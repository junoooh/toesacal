import { types } from "./game.mjs";
import { SITE_URL } from "@/lib/site";
const url = SITE_URL + "/play";
const key = process.env.NEXT_PUBLIC_KAKAO_JS_KEY;
type SDK = {
  init: (k: string) => void;
  isInitialized: () => boolean;
  Share: { sendDefault: (options: object) => void };
};
const sdk = () => (window as Window & { Kakao?: SDK }).Kakao;
export function prepareKakao() {
  if (!key || sdk() || document.querySelector("#play-kakao")) return;
  const script = document.createElement("script");
  script.id = "play-kakao";
  script.src = "https://t1.kakaocdn.net/kakao_js_sdk/2.7.6/kakao.min.js";
  script.crossOrigin = "anonymous";
  script.integrity =
    "sha384-WAtVcQYcmTO/N+C1N+1m6Gp8qxh+3NlnP7X1U7qP6P5dQY/MsRBNTh+e1ahJrkEm";
  document.head.append(script);
}
export async function resultFile(id: number) {
  const [animal, name, quote, , , color] = types[id];
  const img = new Image();
  img.src = "/play/" + animal + ".webp";
  await img.decode();
  await document.fonts.ready;
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 1080, 1350);
  ctx.textAlign = "center";
  function line(str: string, y: number, size: number) {
    ctx.fillStyle = "#24213d";
    ctx.font =
      "bold " + size + "px 'Malgun Gothic', 'Apple SD Gothic Neo', sans-serif";
    ctx.fillText(str, 540, y, 960);
  }
  line("직장인 놀이터   /   나의 회사 캐릭터", 104, 36);
  ctx.drawImage(img, 230, 120, 620, 620);
  line(name, 820, 82);
  line(quote, 925, 43);
  ctx.fillStyle = "#ffffffbb";
  ctx.beginPath();
  ctx.roundRect(65, 996, 950, 135, 40);
  ctx.fill();
  line("찰떡 동료   ·   " + types[id ^ 5][1], 1080, 44);
  line("내 유형 알아보기   toesacal.kr/play", 1255, 37);
  return new Promise<File>((resolve, reject) =>
    canvas.toBlob((b) =>
      b
        ? resolve(new File([b], animal + ".png", { type: "image/png" }))
        : reject(Error()),
    ),
  );
}
export async function share(id: number, file: File | null) {
  const [, name, quote] = types[id];
  const text = "내 직장인 유형은 " + name + "! " + quote;
  const k = sdk();
  if (key && k && location.origin === new URL(url).origin) {
    if (!k.isInitialized()) k.init(key);
    k.Share.sendDefault({
      objectType: "text",
      text,
      link: { webUrl: url, mobileWebUrl: url },
      buttonTitle: "내 유형 알아보기",
    });
    return "카카오톡에서 보낼 대화방을 선택하세요.";
  }
  if (file && navigator.canShare?.({ files: [file] })) {
    await navigator.share({ files: [file] });
    return "";
  }
  const live = location.origin === new URL(url).origin;
  const message = live ? text + " " + url : text;
  if (navigator.share) {
    await navigator.share({ text: message });
    return "";
  }
  await navigator.clipboard.writeText(message);
  return "결과를 복사했어요. 카카오톡 대화방에 붙여넣어 주세요.";
}
