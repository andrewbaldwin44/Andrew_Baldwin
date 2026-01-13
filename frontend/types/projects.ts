import { PortableTextBlock } from '@portabletext/react';

export interface IProjectTag {
  iconUrl: string;
  tag: string;
  projectTagId: string;
}

export interface IProject {
  demoLink?: string;
  description: PortableTextBlock | PortableTextBlock[];
  githubLink?: string;
  imageUrl: string;
  title: string;
  order?: number;
  tags?: IProjectTag[];
}
