// Redmine Light Gallery Integration
// Automatically enhances images in Redmine issues with Light Gallery

(function () {
  "use strict";

  function parseAttachmentIdFromUrl(url) {
    const match = url.match(/\/attachments\/(?:download\/)?(\d+)(?:\/|$)/);
    return match ? match[1] : null;
  }

  // Wait for DOM to be ready
  function initLightGallery() {
    if (typeof lightGallery === "undefined") {
      console.warn("lightGallery library not loaded");
      return;
    }

    // Detect attachment links in the issue details attachment section
    // and filter for image/video/pdf files
    const attachmentLinks = Array.from(
      document.querySelectorAll(
        '.issue.details .attachments a[href*="/attachments/download/"]',
      ),
    ).filter((link) => {
      const href = link.href.toLowerCase();
      return href.match(/\.(jpe?g|png|gif|bmp|webp|svg)(\?|$)/i);
      // TODO: Support video and pdf files
      // return href.match(/\.(jpe?g|png|gif|bmp|webp|svg|mp4|webm|ogg|pdf)(\?|$)/i);
    });

    if (attachmentLinks.length === 0) return;

    // Initialize Light Gallery for this container
    const $dummyButton = document.createElement("button");
    const dynamicGallery = lightGallery($dummyButton, {
      dynamic: true,
      dynamicEl: attachmentLinks.map((link) => ({
        src: link.href,
        thumb: link.href,
        subHtml: link.getAttribute("data-caption") || "",
      })),
      plugins: [
        lgThumbnail,
        lgZoom,
        lgAutoplay,
        lgFullscreen,
        lgHash,
        lgActualSizeClick,
        lgRelativeCaption,
        lgRotate,
        lgVideo,
      ],
      // licenseKey: "0000-0000-0000-0000",
      mode: "lg-fade",
      loop: false,
      mousewheel: true,
      thumbnail: true,
      allowMediaOverlap: true,
      toggleThumb: true,
      showZoomInOutIcons: true,
      hideActualSizeButton: true,
    });

    const attachmentIds = Array.from(attachmentLinks).map((link) =>
      parseAttachmentIdFromUrl(link.href),
    );

    const targetAnchors = Array.from(
      document.querySelectorAll(
        "a[href]" +
          ':not([data-method="delete"])' +
          ':not([href*="/attachments/download/"])' +
          ", img[src]",
      ),
    )
      .filter((el) => {
        const href = el.href || el.src;
        return attachmentIds.some((id) => href.includes(`/attachments/${id}`));
      })
      .forEach((el) => {
        const href = el.href || el.src;
        el.addEventListener("click", function (event) {
          event.preventDefault();
          dynamicGallery.openGallery(
            attachmentIds.indexOf(parseAttachmentIdFromUrl(href)),
          );
        });
      });
  }

  // Initialize when DOM is ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initLightGallery);
  } else {
    initLightGallery();
  }
})();
