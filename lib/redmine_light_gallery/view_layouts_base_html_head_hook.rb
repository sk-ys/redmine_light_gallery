module RedmineLightGallery
  class ViewLayoutsBaseHtmlHeadHook < Redmine::Hook::ViewListener
    def view_layouts_base_html_head(context)
      controller = context[:controller]
      action = controller.action_name

      if (controller.controller_name == 'issues' && ['show'].include?(action))
        # TODO: Add support for the issues index page
        stylesheet_link_tag('lightgallery-bundle.min', plugin: 'redmine_light_gallery') +
        stylesheet_link_tag('redmine_light_gallery', plugin: 'redmine_light_gallery') +
        javascript_include_tag('lightgallery.min', plugin: 'redmine_light_gallery') +
        javascript_include_tag('lg-autoplay.min', plugin: 'redmine_light_gallery') +
        javascript_include_tag('lg-fullscreen.min', plugin: 'redmine_light_gallery') +
        javascript_include_tag('lg-hash.min', plugin: 'redmine_light_gallery') +
        javascript_include_tag('lg-actual-size-click', plugin: 'redmine_light_gallery') +
        javascript_include_tag('lg-relative-caption.min', plugin: 'redmine_light_gallery') +
        javascript_include_tag('lg-rotate.min', plugin: 'redmine_light_gallery') +
        javascript_include_tag('lg-thumbnail.min', plugin: 'redmine_light_gallery') +
        javascript_include_tag('lg-video.min', plugin: 'redmine_light_gallery') +
        javascript_include_tag('lg-zoom.min', plugin: 'redmine_light_gallery') +
        javascript_include_tag('redmine_light_gallery', plugin: 'redmine_light_gallery')
      end
    end
  end
end
