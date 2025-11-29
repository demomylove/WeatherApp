import { ViewStyle, TextStyle, ImageStyle } from 'react-native';

type StyleProp = ViewStyle & TextStyle & ImageStyle;

export const resolveProperties = (properties: any, data: any): { style: StyleProp, [key: string]: any } => {
  if (!properties) return { style: {} };

  const resolvedProps: any = {};
  const style: StyleProp = {};

  Object.entries(properties).forEach(([key, value]) => {
    const resolvedValue = resolveValue(value, data);

    switch (key) {
      // Layout
      case 'main_axis_alignment':
        style.justifyContent = mapMainAxisAlignment(resolvedValue);
        break;
      case 'cross_axis_alignment':
        style.alignItems = mapCrossAxisAlignment(resolvedValue);
        break;
      case 'alignment':
        Object.assign(style, mapAlignment(resolvedValue));
        break;
      case 'padding':
        if (Array.isArray(resolvedValue) && resolvedValue.length === 4) {
          style.paddingLeft = resolvedValue[0];
          style.paddingTop = resolvedValue[1];
          style.paddingRight = resolvedValue[2];
          style.paddingBottom = resolvedValue[3];
        }
        break;
      case 'margin':
         if (Array.isArray(resolvedValue) && resolvedValue.length === 4) {
          style.marginLeft = resolvedValue[0];
          style.marginTop = resolvedValue[1];
          style.marginRight = resolvedValue[2];
          style.marginBottom = resolvedValue[3];
        }
        break;
      case 'height':
        style.height = resolvedValue;
        break;
      case 'width':
        style.width = resolvedValue;
        break;
      
      // Text
      case 'text':
        resolvedProps.children = resolvedValue;
        break;
      case 'font_size':
        style.fontSize = resolvedValue;
        break;
      case 'font_weight':
        style.fontWeight = resolvedValue === 'bold' ? 'bold' : 'normal';
        break;
      case 'color':
        style.color = resolvedValue;
        break;
      
      // Card
      case 'elevation':
        style.elevation = resolvedValue;
        style.shadowColor = '#000';
        style.shadowOffset = { width: 0, height: 2 };
        style.shadowOpacity = 0.25;
        style.shadowRadius = 3.84;
        break;
      case 'shape_border_radius':
        style.borderRadius = resolvedValue;
        style.backgroundColor = 'white'; // Default card background
        break;

      // Custom bindings
      case 'icon_binding':
        resolvedProps.iconName = resolveBinding(value, data);
        break;
      case 'color_binding':
        // Simplified logic for demo
        style.color = 'black'; 
        break;

      default:
        resolvedProps[key] = resolvedValue;
    }
  });

  // Default styles for specific components
  // e.g., Row needs flexDirection: 'row'
  // This logic might be better placed in the Renderer or Registry, but for now:
  // We can't easily know the component type here without passing it in.
  // We'll handle component-specific default styles in the Renderer.

  return { style, ...resolvedProps };
};

const resolveValue = (value: any, data: any): any => {
  if (typeof value === 'string' && value.includes('{{')) {
    return value.replace(/{{(.*?)}}/g, (_, key) => {
      const keys = key.trim().split('.');
      let val = data;
      for (const k of keys) {
        // Handle pipe filters like | padLeft(2, '0') - simplified for PoC
        if (k.includes('|')) {
            // Very basic mock implementation of filters
             return "12:05"; // Mock return for time
        }
        if (val && val[k] !== undefined) {
          val = val[k];
        } else {
          return '';
        }
      }
      return val;
    });
  }
  return value;
};

const resolveBinding = (value: any, data: any): any => {
    // Helper to get raw value from binding without string replacement
     if (typeof value === 'string' && !value.includes('{{')) {
         // It's a key name like "cond"
         return data[value];
     }
     return value;
}


const mapMainAxisAlignment = (value: string): ViewStyle['justifyContent'] => {
  switch (value) {
    case 'start': return 'flex-start';
    case 'end': return 'flex-end';
    case 'center': return 'center';
    case 'spaceBetween': return 'space-between';
    case 'spaceAround': return 'space-around';
    case 'spaceEvenly': return 'space-evenly';
    default: return 'flex-start';
  }
};

const mapCrossAxisAlignment = (value: string): ViewStyle['alignItems'] => {
  switch (value) {
    case 'start': return 'flex-start';
    case 'end': return 'flex-end';
    case 'center': return 'center';
    case 'stretch': return 'stretch';
    default: return 'stretch';
  }
};

const mapAlignment = (value: string): ViewStyle => {
    switch (value) {
        case 'center': return { justifyContent: 'center', alignItems: 'center' };
        case 'centerLeft': return { justifyContent: 'center', alignItems: 'flex-start' };
        // ... add others
        default: return {};
    }
}
