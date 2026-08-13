import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import './App.css';
import profileImg from './assets/img.png';

gsap.registerPlugin(SplitText);

export default function App() {
  const quoteRef = useRef(null);
  const decoysRef = useRef(null);

  useEffect(() => {
    let ctx;

    const randomInteger = (min, max) => {
      return Math.floor(Math.random() * (1 + max - min) + min);
    };

    const initAnimation = () => {
      ctx = gsap.context(() => {
        const quote = quoteRef.current;
        const decoy = decoysRef.current;

        if (!quote || !decoy) return;

        const quoteSplit = SplitText.create(quote, {
          type: 'words',
        });

        const decoySplit = SplitText.create(decoy, {
          type: 'words',
        });

        const allWords = quoteSplit.words.concat(decoySplit.words);

        const tl = gsap.timeline({
          delay: 0.3,
          repeat: 10,
          repeatDelay: 2,
        });

        gsap.set([quote, decoy], {
          visibility: 'visible',
        });

        // 1. 인트로: 사방에서 중앙으로 날아옴
        for (let i = 0; i < allWords.length; i++) {
          const isDecoy = i >= quoteSplit.words.length;
          const wordText = allWords[i].textContent.trim();

          // 기존 위치값 그대로
          let targetX = isDecoy
            ? randomInteger(-320, -60)
            : randomInteger(-300, 300);

          let targetY = isDecoy
            ? randomInteger(70, 190)
            : randomInteger(-120, 120);

          // 성능만 별도 위치
          if (wordText === '성능') {
            targetX = randomInteger(-390, -350);
            targetY = randomInteger(85, 105);
          }

          // 경험만 별도 위치
          if (wordText === '경험') {
            targetX = randomInteger(-170, -130);
            targetY = randomInteger(180, 200);
          }

          tl.fromTo(
            allWords[i],
            {
              x: randomInteger(-400, 400),
              y: randomInteger(-300, 300),
              autoAlpha: 0,
              scale: 0.3,
            },
            {
              duration: 0.6 + Math.random() * 0.4,
              force3D: true,
              rotation: randomInteger(-30, 30),

              x: targetX,
              y: targetY,

              scale: 1,
              autoAlpha: 1,
              ease: 'power3.out',
            },
            Math.random() * 0.4
          );
        }

        // 2. 메인 문구 정렬 및 강조
        for (let i = 0; i < quoteSplit.words.length; i++) {
          tl.to(
            quoteSplit.words[i],
            {
              duration: 0.6,
              rotation: randomInteger(-2, 3),
              x: randomInteger(-1, 1),
              y: randomInteger(-2, 2),
              scale: 1.08,
              ease: 'back.out(1.7)',
            },
            `sentence+=${i * 0.2}`
          );
        }

        // 3. 아웃트로
        tl.to(
          allWords,
          {
            duration: 0.4,
            autoAlpha: 0,
            scale: 0.2,
            ease: 'power2.in',
            stagger: 0.015,
          },
          '+=2'
        );
      });
    };

    document.fonts.ready.then(() => {
      initAnimation();
    });

    return () => {
      if (ctx) ctx.revert();
    };
  }, []);

  return (
    <div className="split-container">

      {/* 프로필 이미지 */}
      <div className="profile-wrapper">
        <img
          src={profileImg}
          alt="Profile"
          className="profile-img"
        />
      </div>

      {/* 메인 타이틀 */}
      <div
        className="split"
        id="quote"
        ref={quoteRef}
      >
        디테일에 집중하는 프론트엔드 개발자
      </div>

      {/* 하위 텍스트 */}
      <div
        className="split"
        id="decoys"
        ref={decoysRef}
      >
        몰입 사용성 성능 가치 논리 구현 소통 밸런스 구조 화면 경험 완성도 반응형
      </div>

    </div>
  );
}