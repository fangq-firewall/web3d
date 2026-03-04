// 注册 GSAP 的 ScrollTrigger 插件
gsap.registerPlugin(ScrollTrigger);

//内容加载完成的事件注册
document.addEventListener("DOMContentLoaded", () => {
  // 初始化 Lenis 平滑滚动库
  const lenis = new Lenis();
  // 滚动时更新 ScrollTrigger
  lenis.on("scroll", ScrollTrigger.update);
  // 将 Lenis 的 requestAnimationFrame 添加到 GSAP 的 ticker
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  // 禁用 GSAP ticker 的延迟平滑处理
  gsap.ticker.lagSmoothing(0);

  // 获取页面元素引用
  const windowContainer = document.querySelector(".window-container");
  const skyContainer = document.querySelector(".sky-container");
  const heroCopy = document.querySelector(".hero-copy");
  const heroHeader = document.querySelector(".hero-header");

  // 计算天空容器的高度和滚动距离
  const skyContainerHeight = skyContainer.offsetHeight;
  const viewportHeight = window.innerHeight;
  const skyMoveDistance = skyContainerHeight - viewportHeight;

  // 初始设置英雄副本元素的 Y 轴位置为 100%
  gsap.set(heroCopy, { yPercent: 100 });

  // 创建 ScrollTrigger 滚动动画
  ScrollTrigger.create({
    trigger: ".hero",           // 触发器元素
    start: "top top",          // 开始时机：触发器顶部到达视窗顶部
    end: `+=${window.innerHeight * 3}px`, // 结束时机：滚动3倍视窗高度
    pin: true,                 // 固定触发器元素
    pinSpacing: true,          // 保持固定的间距
    scrub: 1,                  // 平滑滚动，延迟1秒
    onUpdate: (self) => {
      const progress = self.progress; // 获取滚动进度 (0-1)

      // 计算窗口缩放比例
      let windowScale;
      if (progress <= 0.5) {
        // 前50%进度：从1缩放到4
        windowScale = 1 + (progress / 0.5) * 3;
      } else {
        // 后50%进度：保持最大缩放比例4
        windowScale = 4;
      }

      // 应用窗口容器缩放
      gsap.set(windowContainer, { scale: windowScale });
      // 应用英雄标题缩放和Z轴位移
      gsap.set(heroHeader, { scale: windowScale, z: progress * 500 });

      // 移动天空容器，创建视差效果
      gsap.set(skyContainer, {
        y: -progress * skyMoveDistance,
      });

      // 计算英雄副本元素的Y轴位置
      let heroCopyY;
      if (progress <= 0.66) {
        // 前66%进度：保持原位 (100%)
        heroCopyY = 100;
      } else if (progress >= 1) {
        // 100%进度：完全显示 (0%)
        heroCopyY = 0;
      } else {
        // 66%-100%进度：从100%移动到0%
        heroCopyY = 100 * (1 - (progress - 0.66) / 0.34);
      }

      // 应用英雄副本元素的位置变化
      gsap.set(heroCopy, { yPercent: heroCopyY });
    },
  });
});