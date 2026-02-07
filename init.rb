$LOAD_PATH.unshift File.expand_path(File.dirname(__FILE__) + '/lib')
require_dependency 'redmine_light_gallery/view_layouts_base_html_head_hook'

Redmine::Plugin.register :redmine_light_gallery do
  name 'Redmine lightGallery plugin'
  author 'sk-ys'
  description 'A lightGallery integration plugin for Redmine'
  version '0.2.0'
  url 'http://github.com/sk-ys/redmine_light_gallery'
  author_url 'http://github.com/sk-ys'
end
