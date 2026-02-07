/**
 * lg-actual-size-click.js 
 * lightGallery actual size on image click
 * Copyright (c) 2026 sk-ys http://github.com/sk-ys'
 * @license GPLv3
 */
(function () {
  "use strict";

  if (typeof window === "undefined") return;

  const defaultSettings = {
    actualSizeOnImageClick: true,
    actualSizeIgnoreDragPx: 5,
    actualSizeIgnoreAfterDragMs: 300,
    hideActualSizeButton: false,
  };

  function getEventPoint(event) {
    if (event.touches && event.touches.length > 0) {
      return { x: event.touches[0].clientX, y: event.touches[0].clientY };
    }
    if (event.changedTouches && event.changedTouches.length > 0) {
      return {
        x: event.changedTouches[0].clientX,
        y: event.changedTouches[0].clientY,
      };
    }
    return { x: event.clientX, y: event.clientY };
  }

  function lgActualSizeClick(core, $LG) {
    this.core = core;
    this.$LG = $LG;
    this.settings = Object.assign({}, defaultSettings, core.settings);
    this.dragStartPoint = null;
    this.isDraggingImage = false;
    this.lastDragAt = 0;
  }

  lgActualSizeClick.prototype.init = function () {
    if (!this.settings.actualSizeOnImageClick) return;
    this.bindEvents();
    this.bindVisibilityHandlers();
  };

  lgActualSizeClick.prototype.bindVisibilityHandlers = function () {
    if (!this.settings.hideActualSizeButton) return;

    this.onAfterOpen = () => {
      this.updateActualSizeButtonVisibility();
    };

    this.onAfterSlide = () => {
      this.updateActualSizeButtonVisibility();
    };

    this.core.LGel.on("lgAfterOpen.actualSizeClick", this.onAfterOpen);
    this.core.LGel.on("lgAfterSlide.actualSizeClick", this.onAfterSlide);
  };

  lgActualSizeClick.prototype.updateActualSizeButtonVisibility = function () {
    const outer = this.core.outer.get();
    if (!outer) return;
    const actualSizeButton = outer.querySelector(
      "button[id^='lg-actual-size']",
    );
    if (!actualSizeButton) return;

    if (this.settings.hideActualSizeButton) {
      actualSizeButton.style.display = "none";
      actualSizeButton.setAttribute("aria-hidden", "true");
    } else {
      actualSizeButton.style.display = "";
      actualSizeButton.removeAttribute("aria-hidden");
    }
  };

  lgActualSizeClick.prototype.bindEvents = function () {
    const outer = this.core.outer.get();
    if (!outer) return;

    this.onPointerDown = (event) => {
      if (!event.target.closest(".lg-image")) return;
      this.dragStartPoint = getEventPoint(event);
      this.isDraggingImage = false;
    };

    this.onPointerMove = (event) => {
      if (!this.dragStartPoint) return;
      const point = getEventPoint(event);
      const deltaX = point.x - this.dragStartPoint.x;
      const deltaY = point.y - this.dragStartPoint.y;
      if (Math.hypot(deltaX, deltaY) > this.settings.actualSizeIgnoreDragPx) {
        this.isDraggingImage = true;
      }
    };

    this.onPointerUp = () => {
      if (this.isDraggingImage) this.lastDragAt = Date.now();
      this.dragStartPoint = null;
      this.isDraggingImage = false;
    };

    this.onPointerCancel = () => {
      this.dragStartPoint = null;
      this.isDraggingImage = false;
    };

    this.onClick = (event) => {
      if (
        Date.now() - this.lastDragAt <
        this.settings.actualSizeIgnoreAfterDragMs
      ) {
        return;
      }
      const image = event.target.closest(".lg-image");
      if (!image) return;

      const actualSizeButton = outer.querySelector(
        "button[id^='lg-actual-size'], .lg-actual-size",
      );
      if (!actualSizeButton) return;

      event.preventDefault();
      event.stopPropagation();
      actualSizeButton.click();
    };

    outer.addEventListener("mousedown", this.onPointerDown);
    outer.addEventListener("mousemove", this.onPointerMove);
    outer.addEventListener("mouseup", this.onPointerUp);
    outer.addEventListener("touchstart", this.onPointerDown, { passive: true });
    outer.addEventListener("touchmove", this.onPointerMove, { passive: true });
    outer.addEventListener("touchend", this.onPointerUp);
    outer.addEventListener("touchcancel", this.onPointerCancel);
    outer.addEventListener("click", this.onClick);
  };

  lgActualSizeClick.prototype.destroy = function () {
    const outer = this.core.outer.get();
    if (!outer) return;

    if (this.onAfterOpen) {
      this.core.LGel.off("lgAfterOpen.actualSizeClick", this.onAfterOpen);
    }
    if (this.onAfterSlide) {
      this.core.LGel.off("lgAfterSlide.actualSizeClick", this.onAfterSlide);
    }

    outer.removeEventListener("mousedown", this.onPointerDown);
    outer.removeEventListener("mousemove", this.onPointerMove);
    outer.removeEventListener("mouseup", this.onPointerUp);
    outer.removeEventListener("touchstart", this.onPointerDown);
    outer.removeEventListener("touchmove", this.onPointerMove);
    outer.removeEventListener("touchend", this.onPointerUp);
    outer.removeEventListener("touchcancel", this.onPointerCancel);
    outer.removeEventListener("click", this.onClick);
  };

  window.lgActualSizeClick = lgActualSizeClick;
})();
