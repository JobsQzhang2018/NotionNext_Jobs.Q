/* eslint-disable react/no-unknown-property */
/**
 * 此处样式只对当前主题生效
 * 此处不支持tailwindCSS的 @apply 语法
 * @returns
 */
const Style = () => {
  return (
    <style jsx global>{`
      // 底色
      body {
        background-color: #fdf6e3;
      }
      .dark body {
        background-color: black;
      }

      @font-face {
        font-family: 'Announcement Kai';
        src: url('/fonts/announcement-kai.woff2') format('woff2');
        font-style: normal;
        font-weight: 400;
        font-display: swap;
      }

      #theme-matery .matery-announcement {
        --announcement-text-size: clamp(1.125rem, 2vw, 1.5rem);
        font-family: 'Announcement Kai', 'Kaiti SC', STKaiti, KaiTi, serif;
      }

      #theme-matery #announcement-content .notion {
        color: inherit;
      }

      #theme-matery #announcement-content .notion-page > .notion-text {
        font-size: var(--announcement-text-size);
        line-height: 1.55;
      }

      #theme-matery #announcement-content .notion-viewport + .notion-text {
        font-size: clamp(1.875rem, 3.3vw, 2.5rem);
        font-weight: 600;
        letter-spacing: 0.04em;
      }

      #theme-matery #announcement-content .notion-text > b {
        font-size: calc(var(--announcement-text-size) * 1.39);
        font-weight: 400;
        letter-spacing: 0.025em;
      }

      #theme-matery #announcement-content > #notion-article {
        padding-bottom: clamp(3rem, 7vw, 5rem);
      }

      #theme-matery #announcement-content .notion-page > :nth-last-child(1 of .notion-text) {
        position: relative;
        align-self: center;
        width: fit-content;
        max-width: 100%;
      }

      #theme-matery #announcement-content .notion-page > :nth-last-child(1 of .notion-text)::after {
        content: '';
        position: absolute;
        z-index: 1;
        top: 43%;
        right: -2.625rem;
        width: clamp(4.75rem, 9vw, 7.25rem);
        aspect-ratio: 1;
        background: url('/images/announcement-seal.png') center / contain no-repeat;
        mix-blend-mode: multiply;
        transform: rotate(-8deg);
        pointer-events: none;
      }

      @media (max-width: 639px) {
        #theme-matery .matery-announcement {
          --announcement-text-size: clamp(0.875rem, 4.55vw, 1.125rem);
        }

        #theme-matery #announcement-content .notion-viewport + .notion-text {
          font-size: clamp(1.625rem, 7.5vw, 1.875rem);
        }

        #theme-matery #announcement-content .notion-page > :nth-last-child(1 of .notion-text)::after {
          top: 45%;
          right: -0.25rem;
        }
      }

      /* 设置了从上到下的渐变黑色 */
      #theme-matery .header-cover::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(
          to bottom,
          rgba(0, 0, 0, 0.5) 0%,
          rgba(0, 0, 0, 0.2) 10%,
          rgba(0, 0, 0, 0) 25%,
          rgba(0, 0, 0, 0.2) 75%,
          rgba(0, 0, 0, 0.5) 100%
        );
      }

      // 自定义滚动条
      ::-webkit-scrollbar {
        width: 5px;
        height: 5px;
      }

      ::-webkit-scrollbar-track {
        background: transparent;
      }

      ::-webkit-scrollbar-thumb {
        background-color: #4338ca;
      }

      * {
        scrollbar-width: thin;
        scrollbar-color: #4338ca transparent;
      }
    `}</style>
  )
}

export { Style }
