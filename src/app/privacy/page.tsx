import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "개인정보처리방침",
  description: "퇴사계산기의 개인정보처리방침과 쿠키·광고 이용 안내입니다.",
  alternates: { canonical: "/privacy" },
};

const CONTACT_EMAIL = "wnshping@gmail.com";

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-12">
      <p className="text-sm font-bold text-primary">개인정보처리방침</p>
      <h1 className="mt-2 text-2xl text-text sm:text-3xl">
        퇴사계산기 개인정보처리방침
      </h1>
      <p className="mt-3 text-sm text-sub">
        최초 시행일: 2026년 7월 7일 · 최종 개정일: 2027년 1월 1일
      </p>
      <p className="mt-2 text-sm leading-relaxed text-sub">
        기능별로 브라우저에 남는 정보와 서버로 전송되는 정보, 삭제 방법을 안내합니다.
      </p>

      <div className="mt-8 flex flex-col gap-8 text-sm leading-relaxed text-text">
        <section>
          <h2 className="text-lg text-text">1. 회원가입 및 개인정보 수집</h2>
          <p className="mt-2">
            퇴사계산기는 회원가입 없이 누구나 이용할 수 있는 비회원 계산기
            서비스입니다. 이름, 이메일, 전화번호, 주민등록번호 등 특정
            개인을 식별할 수 있는 정보를 회원가입 절차를 통해 수집하지
            않습니다.
          </p>
          <p className="mt-2">
            익명 퇴사 설문과 직장인 투표는 참여를 선택한 경우에만 답변을 전송합니다.
            제출 시 선택지와 무작위 참여 번호를 전송합니다.
            설문과 투표 데이터베이스에는 개인별 답변 조합 없이 항목별 건수와 중복 방지용 번호를 별도로 보관합니다.
            브라우저에는 제출 중 참여 번호를 저장하고 성공 후 참여 완료 표시로 대체합니다.
          </p>
        </section>

        <section>
          <h2 className="text-lg text-text">2. 계산기 입력 정보의 처리</h2>
          <p className="mt-2">
            퇴직금·실업급여·주휴수당 계산에 입력하신 정보(급여, 근무기간,
            시급 등)와 계산 결과, 퇴사 전 체크리스트 완료 여부는 서버로
            전송되지 않고 이용자의 <strong>브라우저(localStorage)</strong>
            에만 저장됩니다.
          </p>
          <p className="mt-2">
            공용 기기에서는 같은 브라우저를 사용하는 사람이 저장된 결과를 볼 수 있습니다.
            이용 후 브라우저 설정에서 사이트 데이터를 삭제하세요.
          </p>
          <p className="mt-2">
            직장인 유형 테스트는 페이지에서 답변을 처리하며 답변을 설문 서버에 보내지 않습니다.
            결과 이미지를 저장하면 기기에 파일이 남습니다. 공유 기능을 사용하면 선택한 앱이나
            카카오톡에 결과 이미지 또는 결과 문구와 링크가 전달될 수 있습니다.
            링크를 복사하면 기기의 클립보드에 남습니다.
          </p>
        </section>

        <section>
          <h2 className="text-lg text-text">
            3. 자동으로 수집되는 정보 (쿠키·접속기록)
          </h2>
          <p className="mt-2">
            사이트 이용 과정에서 브라우저 종류, 기기 정보, 접속 IP, 방문
            일시, 페이지 이용 기록 등이 쿠키 및 서버 접속 로그를 통해
            자동으로 생성·수집될 수 있습니다. 이 정보는 서비스 품질 개선과
            아래 4번 항목의 광고 게재 목적으로만 사용됩니다.
          </p>
        </section>

        <section>
          <h2 className="text-lg text-text">4. 쿠키와 광고</h2>
          <p className="mt-2">
            홈, 퇴직금·실업급여·주휴수당 계산기, 정보글 목록과 본문, 이용 가이드와 FAQ에서
            카카오 애드핏 광고를 표시할 수 있으며 Google AdSense 스크립트를 불러옵니다.
            통합 결과, 설문과 통계, 직장인 투표, 놀이터, 개인정보처리방침에서는 두 광고 스크립트를 불러오지 않습니다.
          </p>
          <p className="mt-2">
            광고 요청 시 IP 주소, 기기·브라우저 정보와 방문 페이지 정보가 광고 사업자에게 전달될 수 있습니다.
            카카오의 정보 처리와 이용자 설정은{" "}
            <a className="text-primary underline" href="https://privacy.kakao.com/" target="_blank" rel="noopener noreferrer">카카오 프라이버시</a>에서 확인할 수 있습니다.
            Google을 포함한 제3자 공급업체는
            쿠키(광고 식별자 포함)를 사용하여 이용자가 퇴사계산기 또는 다른
            웹사이트를 방문한 기록을 바탕으로 맞춤형 광고를 게재할 수
            있습니다.
          </p>
          <p className="mt-2">
            이용자는{" "}
            <a
              href="https://adssettings.google.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline"
            >
              Google 광고 설정
            </a>
            에서 맞춤 광고를 비활성화할 수 있으며, 브라우저 설정에서 쿠키
            저장을 거부할 수도 있습니다. 다만 쿠키 저장을 거부하는 경우
            일부 서비스 이용에 어려움이 있을 수 있습니다. Google의 광고
            정책에 대한 자세한 내용은{" "}
            <a
              href="https://policies.google.com/technologies/partner-sites"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline"
            >
              Google 파트너 사이트 정책
            </a>
            에서 확인할 수 있습니다.
          </p>
        </section>

        <section>
          <h2 className="text-lg text-text">5. 개인정보의 제3자 제공 및 국외 이전</h2>
          <p className="mt-2">
            사이트는 Cloudflare를 통해 페이지를 제공하고 설문·투표 데이터를 저장합니다.
            호스팅 과정에서 접속 기록이 해외 서버에서 처리될 수 있습니다. 또한 광고 게재를 위해
            이용되는 쿠키·기기 정보 등은 서비스 특성상 Google 등 해외
            사업자의 서버에서 처리될 수 있습니다.
          </p>
        </section>

        <section>
          <h2 className="text-lg text-text">6. 개인정보의 보유 기간</h2>
          <p className="mt-2">
            계산기 입력값과 결과는 서버에 보관되지 않고 이용자의 브라우저에만
            저장되므로, 퇴사계산기는 해당 정보를 별도의 기간 동안 보유하지
            않습니다. 브라우저의 계산 기록과 참여 표시는 사이트 데이터를 삭제하면 지워집니다.
            직접 저장한 이미지 파일은 별도로 삭제해야 합니다.
          </p>
          <p className="mt-2">
            설문·투표 집계와 중복 참여 방지 번호에는 현재 서버의 자동 삭제 기한이 없습니다.
            투표는 주별로 집계하며 새 주가 시작되거나 브라우저 기록을 지워도 기존 서버 기록은 삭제되지 않습니다.
            개인별 답변 조합을 보관하지 않아 제출 후 특정 응답만 찾아 변경하기 어렵습니다.
          </p>
          <p className="mt-2">
            광고 관련 쿠키의 보유 기간은 Google 등 광고 사업자의
            정책을 따릅니다.
          </p>
        </section>

        <section>
          <h2 className="text-lg text-text">7. 만 14세 미만 아동의 개인정보</h2>
          <p className="mt-2">
            퇴사계산기는 만 14세 미만 아동을 대상으로 개인정보를 의도적으로
            수집하지 않습니다.
          </p>
        </section>

        <section>
          <h2 className="text-lg text-text">8. 이용자의 권리</h2>
          <p className="mt-2">
            브라우저에 저장된 계산 결과와 체크리스트 데이터는 이용자가 직접
            브라우저 설정에서 사이트 데이터를 삭제하여 언제든지 제거할 수
            있습니다. 광고 맞춤 설정 거부 방법은 4번 항목을 참고해주세요.
          </p>
        </section>

        <section>
          <h2 className="text-lg text-text">9. 개인정보 보호책임자 및 문의</h2>
          <p className="mt-2">
            개인정보처리방침에 대해 궁금한 점이나 요청 사항이 있다면 아래
            이메일로 문의해주세요.
          </p>
          <p className="mt-2 font-medium text-primary">{CONTACT_EMAIL}</p>
        </section>

        <section>
          <h2 className="text-lg text-text">10. 방침 변경</h2>
          <p className="mt-2">
            법령이나 서비스 정책 변경에 따라 이 방침이 수정될 수 있으며,
            변경 시 이 페이지의 최종 개정일을 갱신하여 공지합니다. 서비스
            이용 전반에 대한 약관은{" "}
            <Link href="/terms" className="text-primary underline">
              이용약관
            </Link>
            을 참고해주세요.
          </p>
        </section>
      </div>
    </div>
  );
}
