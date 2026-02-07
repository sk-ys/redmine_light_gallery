# Redmine lightGallery Plugin

A lightweight image gallery plugin for Redmine that integrates the [lightGallery](https://github.com/sachinchoolur/lightGallery) JavaScript library to display images attached to issues.

## Features

- Display images with lightGallery on the issue page (jpg, png, gif, bmp, webp, svg)
- Display video attachments with HTML5 controls (mp4, webm, ogg, mov, avi, flv, mkv)
- Display PDF attachments in an inline viewer
- Includes the following lightGallery plugins:
  - Autoplay
  - Fullscreen
  - Hash
  - Relative caption
  - Rotate
  - Thumbnail
  - Video
  - Zoom
  - Actual size click (custom plugin)

## Installation

1. Clone the plugin into your Redmine plugins directory:

```bash
cd plugins
git clone https://github.com/sk-ys/redmine_light_gallery.git
```

2. Restart Redmine

## Usage

Click an image, video, or PDF file on an issue page and LightGallery opens automatically.
Links to image, video, and PDF files are also supported.

## Requirements

- Redmine 6.1 (Other versions are untested.)
- lightGallery library v2.9.0 (bundled in assets/)

## License

This plugin is licensed under GPLv3. See LICENSE file for details.

### Notice regarding lightGallery licensing

This plugin bundles the lightGallery library (v2.9.0), which is provided under a dual license:

- GPLv3 (open source)
- Commercial license (for proprietary use)

This plugin itself is licensed under GPLv3 and uses lightGallery under its GPLv3 terms.

For details about lightGallery’s licensing, please review the official license information:
https://github.com/sachinchoolur/lightGallery

## Support

For issues and feature requests, visit the [GitHub repository](https://github.com/sk-ys/redmine_light_gallery).
