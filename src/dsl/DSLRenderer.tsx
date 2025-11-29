import React from 'react';
import { View } from 'react-native';
import { ComponentRegistry } from './ComponentRegistry';
import { resolveProperties } from './PropertyResolver';

interface DSLRendererProps {
  node: any;
  data: any;
}

export const DSLRenderer: React.FC<DSLRendererProps> = ({ node, data }) => {
  if (!node) return null;

  const Component = ComponentRegistry[node.component_type];

  if (!Component) {
    console.warn(`Unknown component type: ${node.component_type}`);
    return null;
  }

  const { style, ...props } = resolveProperties(node.properties, data);

  // Apply default styles based on component type
  const defaultStyle: any = {};
  if (node.component_type === 'Row') {
    defaultStyle.flexDirection = 'row';
  } else if (node.component_type === 'Column') {
    defaultStyle.flexDirection = 'column';
  } else if (node.component_type === 'Center') {
      defaultStyle.justifyContent = 'center';
      defaultStyle.alignItems = 'center';
      defaultStyle.flex = 1; // Often Center implies taking up space
  } else if (node.component_type === 'Align') {
      defaultStyle.flex = 1; // Align usually wraps a full area
  }

  // Handle children
  const children = node.children?.map((child: any, index: number) => (
    <DSLRenderer key={index} node={child} data={data} />
  ));

  return (
    <Component style={[defaultStyle, style]} {...props}>
      {children}
    </Component>
  );
};
