{% for item in module.items %}
	{% inline_text field="title" value="{{ item.title }}" %}
	{{ item.team_size_minimum }}
	{{ item.team_size_maximum }}
	{% for item2 in item.plan_items %}
		{% inline_text field="plan_item" value="{{ item2.plan_item }}" %}
		{% if item2.disable_item %}
			<!-- HTML to show when checked -->
		{% endif %}
		{% if item2.check_icon.src %}
			{% set sizeAttrs = 'width="{{ item2.check_icon.width }}" height="{{ item2.check_icon.height }}"' %}
			{% if item2.check_icon.size_type == 'auto' %}
				{% set sizeAttrs = 'style="max-width: 100%; height: auto;"' %}
			{% elif item2.check_icon.size_type == 'auto_custom_max' %}
				{% set sizeAttrs = 'width="100%" height="auto" style="max-width: {{ item2.check_icon.max_width }}px; max-height: {{ item2.check_icon.max_height }}px"' %}
			{% endif %}
		
		{% endif %}
		{% if item2.close_icon.src %}
			{% set sizeAttrs = 'width="{{ item2.close_icon.width }}" height="{{ item2.close_icon.height }}"' %}
			{% if item2.close_icon.size_type == 'auto' %}
				{% set sizeAttrs = 'style="max-width: 100%; height: auto;"' %}
			{% elif item2.close_icon.size_type == 'auto_custom_max' %}
				{% set sizeAttrs = 'width="100%" height="auto" style="max-width: {{ item2.close_icon.max_width }}px; max-height: {{ item2.close_icon.max_height }}px"' %}
			{% endif %}
		
		{% endif %}
	{% endfor %}
	{{ item.button_link.href }}
{% endfor %}