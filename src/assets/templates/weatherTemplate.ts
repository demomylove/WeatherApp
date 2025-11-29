export const weatherTemplate = `
page:
  id: "WeatherCard"
  body:
    component_type: "Align"
    properties:
      alignment: "centerLeft"
    children:
      - component_type: "ConstrainedBox"
        properties:
          max_width_ratio: 0.5
        children:
          - component_type: "Card"
            properties:
              shape_border_radius: 12
              elevation: 6
              margin: [4, 4, 4, 4]
            children:
              - component_type: "Padding"
                properties:
                  padding: [16, 16, 16, 16]
                children:
                  - component_type: "Column"
                    properties:
                      cross_axis_alignment: "start"
                    children:
                      - component_type: "Row"
                        properties:
                          main_axis_alignment: "spaceBetween"
                        children:
                          - component_type: "Text"
                            properties:
                              text: "{{city}}"
                              font_size: 18
                              font_weight: "bold"
                          - component_type: "Text"
                            properties:
                              text: "{{date.hour}}:{{date.minute}}"
                              color: "#888888"

                      - component_type: "SizedBox"
                        properties:
                          height: 10

                      - component_type: "Center"
                        children:
                          - component_type: "Text"
                            properties:
                              text: "[ICON: {{cond}}]" 
                              font_size: 16
                              color: "blue"

                      - component_type: "SizedBox"
                        properties:
                          height: 8

                      - component_type: "Center"
                        children:
                          - component_type: "Text"
                            properties:
                              text: "{{cond}}"
                              font_size: 20
                              color_binding: "style"
                              font_weight: "bold"

                      - component_type: "SizedBox"
                        properties:
                          height: 4

                      - component_type: "Center"
                        children:
                          - component_type: "Text"
                            properties:
                              text: "{{low}}°C - {{high}}°C"
                              font_size: 16

                      - component_type: "SizedBox"
                        properties:
                          height: 4

                      - component_type: "Center"
                        children:
                          - component_type: "Text"
                            properties:
                              text: "{{extra}}"
                              font_size: 14
                              color: "#666666"
`;
