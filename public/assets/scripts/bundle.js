/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./src/scripts/main.js":
/*!*****************************!*\
  !*** ./src/scripts/main.js ***!
  \*****************************/
/***/ (() => {

eval("const formatAMPM = date => {\n  let hours = date.getHours();\n  let minutes = date.getMinutes();\n  hours %= 12;\n  hours = hours || 12;\n  minutes = minutes < 10 ? `0${minutes}` : minutes;\n  return `${hours}:${minutes}`;\n};\nconst reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');\n\n// Clock in the top bar\nconst span = document.getElementById('span');\nif (span) {\n  const time = () => {\n    span.textContent = formatAMPM(new Date());\n  };\n  time();\n  setInterval(time, 1000);\n}\n\n// Reading progress on blog posts\nconst post = document.querySelector('.blog-post');\nif (post) {\n  const bar = document.createElement('div');\n  bar.className = 'read-progress';\n  bar.setAttribute('aria-hidden', 'true');\n  document.body.appendChild(bar);\n  const updateProgress = () => {\n    const max = document.documentElement.scrollHeight - window.innerHeight;\n    const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0;\n    bar.style.setProperty('--progress', progress);\n  };\n  window.addEventListener('scroll', updateProgress, {\n    passive: true\n  });\n  updateProgress();\n}\n\n// Fade sections in as they enter the viewport\nconst reveals = document.querySelectorAll('.reveal');\nif ('IntersectionObserver' in window) {\n  const observer = new IntersectionObserver(entries => {\n    entries.forEach(entry => {\n      if (entry.isIntersecting) {\n        entry.target.classList.add('is-visible');\n        observer.unobserve(entry.target);\n      }\n    });\n  }, {\n    rootMargin: '0px 0px -8% 0px',\n    threshold: 0.08\n  });\n  reveals.forEach(el => observer.observe(el));\n} else {\n  reveals.forEach(el => el.classList.add('is-visible'));\n}\n\n// Card rows: previous / next buttons that page by whole cards. They only\n// show when the row overflows, and each disables at its end of the row.\ndocument.querySelectorAll('[data-shelf]').forEach(shelf => {\n  const track = shelf.querySelector('.track');\n  const nav = shelf.querySelector('.shelf-nav');\n  if (!track || !nav) return;\n  const prev = nav.querySelector('[data-dir=\"-1\"]');\n  const next = nav.querySelector('[data-dir=\"1\"]');\n  const update = () => {\n    const max = track.scrollWidth - track.clientWidth;\n    nav.hidden = max <= 2;\n    prev.disabled = track.scrollLeft <= 2;\n    next.disabled = track.scrollLeft >= max - 2;\n  };\n  const page = dir => {\n    const card = track.querySelector('li');\n    if (!card) return;\n    const style = getComputedStyle(track);\n    const gap = parseFloat(style.columnGap) || 0;\n    const step = card.getBoundingClientRect().width + gap;\n    const view = track.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);\n    const count = Math.max(1, Math.floor((view + gap) / step));\n    track.scrollBy({\n      left: dir * step * count,\n      behavior: reduceMotion.matches ? 'auto' : 'smooth'\n    });\n  };\n  prev.addEventListener('click', () => page(-1));\n  next.addEventListener('click', () => page(1));\n  let frame = 0;\n  track.addEventListener('scroll', () => {\n    cancelAnimationFrame(frame);\n    frame = requestAnimationFrame(update);\n  }, {\n    passive: true\n  });\n  if ('ResizeObserver' in window) {\n    new ResizeObserver(update).observe(track);\n  } else {\n    window.addEventListener('resize', update);\n  }\n  update();\n});\n\n//# sourceURL=webpack://live-reload-vanilla-website-template/./src/scripts/main.js?");

/***/ }),

/***/ "./src/styles/main.scss":
/*!******************************!*\
  !*** ./src/styles/main.scss ***!
  \******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n// extracted by mini-css-extract-plugin\n\n\n//# sourceURL=webpack://live-reload-vanilla-website-template/./src/styles/main.scss?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The require scope
/******/ 	var __webpack_require__ = {};
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	__webpack_modules__["./src/scripts/main.js"](0, {}, __webpack_require__);
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["./src/styles/main.scss"](0, __webpack_exports__, __webpack_require__);
/******/ 	
/******/ })()
;