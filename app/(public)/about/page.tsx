import { site } from "@/lib/content";
import type { Metadata } from "next";
import styles from "./about.module.css";

export const metadata: Metadata = { title: "학회 소개" };

const topics = [
  [
    "Cloud Infrastructure",
    "AWS 컴퓨팅, 스토리지, 데이터베이스, 클라우드 아키텍처 및 서버리스 기술",
  ],
  [
    "Networking",
    "TCP/IP, VPC, DNS, 라우팅, 로드밸런싱 및 클라우드 네트워크 설계",
  ],
  [
    "System & Operations",
    "Linux, 서버 운영, 모니터링, 장애 대응, 가용성 및 비용 최적화",
  ],
  [
    "DevOps & Cloud Native",
    "Docker, Kubernetes, CI/CD, Infrastructure as Code 및 운영 자동화",
  ],
  ["Cloud Security", "IAM, 접근 제어, 네트워크 보안 및 클라우드 보안 설계"],
  ["AI & Data", "클라우드 기반 데이터 처리, 인공지능 및 머신러닝 서비스 활용"],
];

const events = [
  [
    "Guest Speaker Session",
    "클라우드 및 IT 분야의 현직자, 기술 전문가 등을 초청하여 실무 기술과 커리어 경험을 공유하는 강연을 추진합니다.",
  ],
  [
    "Networking & Community",
    "다른 대학의 AWS Student Builder Group과 교류하며 다양한 기술적 경험과 관점을 공유합니다.",
  ],
  [
    "Student Community Day",
    "다른 대학의 AWS Student Builder Group과 함께 기술 발표, 워크숍 및 네트워킹을 진행하는 학생 주도 행사를 추진할 수 있습니다.",
  ],
  [
    "Certification & Career Development",
    "AWS 자격증 준비, 기술 역량 개발 및 클라우드 관련 진로 탐색을 위한 학습 활동을 지원합니다.",
  ],
];

export default function AboutPage() {
  const links = site.socialLinks;
  return (
    <article className={styles.about}>
      <header className={styles.intro}>
        <h1 lang="en">
          AWS Student <br />
          Builder Group <span>at Sogang University</span>
        </h1>
        <div>
          <p>
            AWS Student Builder Group at Sogang University는 AWS의 글로벌 대학생
            커뮤니티 프로그램을 기반으로 운영되는 서강대학교 학생 주도 기술
            커뮤니티입니다.
          </p>
          <p>
            클라우드 기술을 단순히 사용하는 것을 넘어 기술의 원리를 이해하고,
            직접 구현하며, 그 과정에서 얻은 지식과 경험을 함께 나누는 것을
            목표로 합니다.
          </p>
          <p>
            클라우드 인프라를 중심으로 네트워크, 시스템, DevOps, 보안, AI 등
            다양한 기술 분야를 탐구하며 함께 성장하는 학습 환경을 만들어갑니다.
          </p>
        </div>
      </header>

      <section className="home-section">
        <div className={styles.session}>
          <div>
            <h2>정규 세션</h2>
            <p>
              정규 학기에는 격주 단위로 대면 세션을 진행합니다. 기술에 대한
              이해를 높이는 테크토크와 이를 직접 구현하는 핸즈온 워크숍을
              연계하여 진행합니다.
            </p>
          </div>
          <ul className={styles.facts}>
            <li>격주 대면</li>
            <li>회당 2시간 이내</li>
            <li>봄학기 약 6회</li>
          </ul>
        </div>
        <ol className={styles.process}>
          <li>
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path
                fillRule="evenodd"
                d="M3 3h18v2h2v12h-2v2H10v2H8v2H5v-4H3v-2H1V5h2zm2 2v2H3v8h2v2h2v2h1v-2h11v-2h2V7h-2V5z"
              />
              <path d="M6 10h3v3H6zm5 0h3v3h-3zm5 0h3v3h-3z" />
            </svg>
            <h3 lang="en">Tech Talk</h3>
            <p>
              다양한 기술의 동작 원리, 활용 사례 및 기술 생태계의 변화를 주제로
              발표합니다.
            </p>
            <p>
              발표와 질의응답을 통해 기술에 대한 이해를 높이고 서로의 지식과
              관점을 공유합니다.
            </p>
          </li>
          <li>
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path
                fillRule="evenodd"
                d="M1 3h22v18H1zm2 5v11h18V8zm1-3v1h2V5zm4 0v1h2V5z"
              />
              <path d="M6 10h2v2H6zm2 2h2v3H8zm-2 3h2v2H6zm6 0h6v2h-6z" />
            </svg>
            <h3 lang="en">Hands-on Workshop</h3>
            <p>
              테크토크에서 다룬 기술을 실제 클라우드 환경에서 직접 구현합니다.
            </p>
            <p>
              AWS 서비스를 활용한 인프라 구성, 시스템 배포, 운영 자동화 등의
              실습을 진행하며 기술적 문제를 해결하는 경험을 쌓습니다.
            </p>
          </li>
          <li>
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path
                fillRule="evenodd"
                d="M4 1h12v2h2v2h2v2h1v16H4zm2 2v18h13V9h-6V3zm9 1v3h3V6h-2V4z"
              />
              <path d="M8 11h9v2H8zm0 4h9v2H8z" />
            </svg>
            <h3 lang="en">Knowledge Sharing</h3>
            <p>
              세션에서 다룬 내용과 실습 과정, 문제 해결 경험을 기술 문서로
              기록하고 공유합니다. 학습 내용은 학회 웹사이트 및 관련 기술
              커뮤니티를 통해 지속적으로 축적합니다.
            </p>
          </li>
        </ol>
      </section>

      <section className={`home-section ${styles.split}`}>
        <div>
          <h2>스터디 및 프로젝트</h2>
          <p>
            정규 세션 외에도 구성원들의 관심 분야에 따라 소규모 스터디와 팀
            프로젝트를 진행할 수 있습니다.
          </p>
        </div>
        <ul className={styles.list}>
          <li>관심 기술 분야에 대한 심화 학습</li>
          <li>AWS 자격증 및 클라우드 기술 학습</li>
          <li>클라우드 기반 팀 프로젝트</li>
          <li>실습 및 프로젝트 결과 공유</li>
          <li>기술 문서 작성 및 경험 공유</li>
        </ul>
      </section>

      <section className="home-section technology">
        <h2>주요 학습 분야</h2>
        <dl>
          {topics.map(([name, description]) => (
            <div key={name}>
              <dt lang="en">{name}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="home-section">
        <h2>연간 활동 일정</h2>
        <p>
          2027년 봄학기를 시작으로 정규 학기 중심의 1기 활동을 진행할
          예정입니다.
        </p>
        <ol className={styles.timeline}>
          <li>
            <span>1~2월</span>학회 운영 준비 및 정규 세션 기획
          </li>
          <li>
            <span>2월 말~3월 초</span>General Member 모집
          </li>
          <li>
            <span>3~6월</span>봄학기 정규 세션 및 스터디, 프로젝트 등 이벤트
            활동
          </li>
        </ol>
        <p>
          정규 학기에는 격주 단위로 세션을 진행하며, 봄학기 기준 약 6회, 회당
          2시간 이내의 활동을 계획하고 있습니다.
        </p>
        <p className={styles.note}>
          세부 일정과 활동 내용은 학사 일정 및 학회 운영 상황에 따라 조정될 수
          있습니다.
        </p>
      </section>

      <section className="home-section">
        <h2>특별 행사 및 커뮤니티 활동</h2>
        <dl className={styles.events}>
          {events.map(([name, description]) => (
            <div key={name}>
              <dt lang="en">{name}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
        <p className={styles.note}>
          특별 행사는 학회 운영 상황과 AWS 프로그램의 지원 및 승인 여부에 따라
          진행됩니다.
        </p>
      </section>

      <section className={`home-section ${styles.split}`}>
        <div>
          <h2>학습 지원 및 성장 기회</h2>
          <p>
            AWS의 글로벌 학생 커뮤니티 프로그램을 기반으로 다양한 학습 리소스와
            성장 기회를 활용할 수 있습니다.
          </p>
        </div>
        <div>
          <ul className={styles.list}>
            <li>
              <a href="https://skillbuilder.aws/">AWS Skill Builder</a>를 활용한
              체계적인 클라우드 학습
            </li>
            <li>
              <a href="https://builder.aws.com/">AWS Builder Center</a>를 통한
              기술 콘텐츠 탐색 및 지식 공유
            </li>
            <li>
              AWS 학생 인증 및{" "}
              <a href="https://builder.aws.com/student-rewards">
                리워드 프로그램
              </a>{" "}
              참여
            </li>
            <li>클라우드 실습 및 자격증 준비 기회</li>
            <li>다른 대학 및 글로벌 AWS 커뮤니티와의 교류</li>
          </ul>
          <p className={styles.note}>
            AWS에서 제공하는 크레딧, 학습 리소스 및 자격증 관련 혜택은 각
            프로그램의 참여 조건과 정책에 따라 제공됩니다.
          </p>
        </div>
      </section>

      <section className="home-section home-contact">
        <h2>Contact</h2>
        <p>
          학회 활동, 회원 모집, 행사 및 협업에 대한 문의는 아래 이메일로 연락해
          주세요.
        </p>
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
      {links.length > 0 && (
        <section className="separated">
          <h2>공식 커뮤니티</h2>
          <div className="button-row">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.url}
                className="button secondary"
                rel="noopener noreferrer"
              >
                {link.label}
              </a>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
