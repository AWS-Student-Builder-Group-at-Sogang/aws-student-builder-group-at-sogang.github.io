import Link from "next/link";
import { CloudResources } from "@/components/cloud-resources";
import { CloudGraphic } from "@/components/cloud-graphic";

function HeroNetwork() {
  return (
    <svg
      className="hero-network"
      aria-hidden="true"
      viewBox="0 0 640 240"
      fill="none"
      stroke="currentColor"
    >
      <g strokeOpacity=".16">
        <path d="M0 0L130 47L278 12L385 89L514 51L640 146M130 47L258 106L385 89L497 180L640 146M514 51L497 180L640 240M278 12L266 0M514 51L569 0" />
        <path
          className="network-detail"
          d="M258 106L278 12M385 89L421 0M514 51L640 25M497 180L351 151L258 106"
        />
      </g>
      <g fill="currentColor" fillOpacity=".35" stroke="none">
        <circle cx="130" cy="47" r="3" />
        <circle cx="278" cy="12" r="3" />
        <circle cx="258" cy="106" r="3" />
        <circle cx="385" cy="89" r="4" />
        <circle cx="514" cy="51" r="4" />
        <circle cx="497" cy="180" r="3" />
      </g>
      <path
        className="network-signal"
        pathLength="100"
        d="M130 47L258 106L385 89L514 51L640 146"
      />
    </svg>
  );
}

export default function HomePage() {
  return (
    <>
      <section className="home-hero">
        <HeroNetwork />
        <div>
          <p className="eyebrow">AWS Student Builder Group at Sogang University</p>
          <h1>
            함께 배우고 만드는
            <br />
            <span>클라우드의 경험</span>
          </h1>
          <p className="intro-description">
            테크토크에서 나눈 생각을 핸즈온으로 직접 만들고,{" "}
            <br className="desktop-break" />
            세션과 행사에서 쌓은 경험을 함께 기록합니다.
          </p>
          <div className="button-row">
            <Link className="button" href="/sessions">
              활동 기록 보기
            </Link>
            <Link className="button secondary" href="/about">
              학회 소개
            </Link>
          </div>
        </div>
        <CloudGraphic />
        <HeroNetwork />
      </section>
      <section className="home-section cloud-intro">
        <div>
          <h2>AWS 클라우드란?</h2>
          <p>
            AWS(Amazon Web Services)는 서버, 스토리지, 네트워크, 데이터베이스 등
            다양한 IT 리소스를 인터넷을 통해 제공하는 클라우드 플랫폼입니다.
          </p>
          <p>
            물리적인 인프라를 직접 구축하지 않고도 서비스를 개발하고 배포하며,
            필요에 따라 인프라를 확장하고 운영할 수 있습니다.
          </p>
        </div>
        <CloudResources />
      </section>
      <section className="home-section community-intro">
        <div>
          <h2>ASBG에서는 무엇을 하나요?</h2>
          <p>
            AWS Student Builder Group at Sogang University는 AWS의 글로벌 대학생
            커뮤니티 프로그램을 기반으로 운영되는 서강대학교 학생 주도 기술
            커뮤니티입니다.
          </p>
          <p>
            클라우드 기술의 원리를 탐구하고, 직접 구현하며, 서로의 지식과 경험을
            공유합니다.
          </p>
        </div>
        <div className="community-activities">
          <section>
            <h3>테크토크</h3>
            <p>
              다양한 기술의 원리와 활용 사례를 탐구하고 발표를 통해 지식과
              경험을 공유합니다.
            </p>
          </section>
          <section>
            <h3>핸즈온</h3>
            <p>
              학습한 기술을 직접 구현하며 클라우드 인프라 구축과 문제 해결을
              경험합니다.
            </p>
          </section>
          <section>
            <h3>스터디 및 프로젝트</h3>
            <p>
              공통의 관심사를 가진 구성원들과 함께 기술을 심도 있게 탐구하고
              결과물을 만들어갑니다.
            </p>
          </section>
        </div>
      </section>
      <section className="home-section technology">
        <h2>우리가 탐구하는 기술</h2>
        <p>클라우드를 중심으로 다양한 기술 분야를 연결하고 탐구합니다.</p>
        <dl>
          <div>
            <dt>Cloud Infrastructure</dt>
            <dd>AWS 서비스, 클라우드 아키텍처, 인프라 설계</dd>
          </div>
          <div>
            <dt>Networking</dt>
            <dd>VPC, DNS, 로드밸런싱, 네트워크 아키텍처</dd>
          </div>
          <div>
            <dt>DevOps &amp; Cloud Native</dt>
            <dd>Docker, Kubernetes, CI/CD, IaC</dd>
          </div>
          <div>
            <dt>Security</dt>
            <dd>IAM, 접근 제어, 클라우드 보안</dd>
          </div>
          <div>
            <dt>Data &amp; AI</dt>
            <dd>데이터 처리, AI 및 머신러닝 서비스</dd>
          </div>
          <div>
            <dt>System &amp; Operations</dt>
            <dd>서버 운영, 모니터링, 장애 대응, 비용 최적화</dd>
          </div>
        </dl>
      </section>
      <section className="home-section home-contact">
        <div>
          <h2>Contact</h2>
          <p>
            학회 활동 및 협업에 대해 궁금한 점이 있으신가요?
            <br />
            아래 이메일로 문의해 주세요.
          </p>
        </div>
        <a href="mailto:asbg.sgu@gmail.com">
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          >
            <rect x="1.5" y="3.5" width="17" height="13" rx="2" />
            <path d="m2 5 8 6 8-6" />
          </svg>
          asbg.sgu@gmail.com
        </a>
      </section>
    </>
  );
}
