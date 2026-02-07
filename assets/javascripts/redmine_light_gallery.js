// Redmine Light Gallery Integration
// Automatically enhances images in Redmine issues with Light Gallery

(function () {
  "use strict";

  const imgExtensions = ["jpg", "jpeg", "png", "gif", "bmp", "webp", "svg"];
  const videoExtensions = ["mp4", "webm", "ogg", "mov", "avi", "flv", "mkv"];
  const mimeTypeMap = {
    mp4: "video/mp4",
    webm: "video/webm",
    ogg: "video/ogg",
    mov: "video/quicktime",
    avi: "video/x-msvideo",
    flv: "video/x-flv",
    mkv: "video/x-matroska",
  };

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
      const hrefLower = link.href.toLowerCase();
      return hrefLower.match(
        new RegExp(
          "\\.(" +
            imgExtensions.join("|") +
            "|" +
            videoExtensions.join("|") +
            "|pdf" +
            ")(\\?|$)",
          "i",
        ),
      );
    });

    if (attachmentLinks.length === 0) return;

    // Initialize Light Gallery for this container
    const $dummyButton = document.createElement("button");
    const dynamicGallery = lightGallery($dummyButton, {
      dynamic: true,
      dynamicEl: attachmentLinks.map((link) => {
        const href = link.href;
        const attachmentId = parseAttachmentIdFromUrl(href);
        const isVideo = new RegExp(
          "\\.(" + videoExtensions.join("|") + ")(\\?|$)",
          "i",
        ).test(href.toLowerCase());
        const isPdf = /\.pdf(\?|$)/i.test(href.toLowerCase());
        const caption = link.textContent; // Filename
        const thumbnailImgEl = document.querySelector(
          `img[src*='/attachments/thumbnail/${attachmentId}']`,
        );

        if (isVideo) {
          // Video file - use video property with controls attribute
          const videoType = href
            .toLowerCase()
            .match(
              new RegExp("\\.(" + videoExtensions.join("|") + ")(\\?|$)", "i"),
            )[1]
            .toLowerCase();
          const mimeType = mimeTypeMap[videoType] || "video/mp4";
          const videoIconThumbnail = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23333' width='100' height='100'/%3E%3Cpolygon fill='%23fff' points='41.25,31.25 41.25,68.75 68.75,50'/%3E%3C/svg%3E`;

          return {
            src: "", // Empty src is required for isVideo() to detect html5 video
            thumb: thumbnailImgEl?.src || videoIconThumbnail,
            video: JSON.stringify({
              source: [{ src: href, type: mimeType }],
              attributes: { controls: "controls" },
            }),
            subHtml: caption,
          };
        } else if (isPdf) {
          // PDF file - use iframe to display PDF
          const pdfIconThumbnail = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23e2e2e2' width='100' height='100'/%3E%3Ctext x='50' y='55' font-size='30' text-anchor='middle' fill='%23333' font-family='Arial, sans-serif'%3EPDF%3C/text%3E%3C/svg%3E`;
          return {
            src: "",
            thumb: thumbnailImgEl?.src || pdfIconThumbnail,
            iframe: true,
            src: href,
            subHtml: caption,
          };
        } else {
          // Image file configuration
          return {
            src: href,
            thumb: thumbnailImgEl?.src || href,
            subHtml: caption,
          };
        }
      }),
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
      iframeHeight: "calc(100vh - 100px)",
      iframeMaxHeight: "calc(100vh - 100px)", // Keep the PDF toolbar visible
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
