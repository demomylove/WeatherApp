import React from 'react';
import { View, Text, Image } from 'react-native';

export const ComponentRegistry: Record<string, React.ComponentType<any>> = {
  Column: View,
  Row: View,
  Text: Text,
  Image: Image,
  Container: View,
  SizedBox: View,
  Center: View,
  Padding: View,
  Align: View,
  ConstrainedBox: View,
  Card: View,
  Icon: View, // Placeholder for Icon
};
