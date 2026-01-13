import {
  PortableText as BasePortableText,
  type PortableTextBlock,
  type PortableTextComponents,
} from "@portabletext/react";
import Link from "next/link";

const components: PortableTextComponents = {
  marks: {
    link: ({ value, children }) => (
      <Link href={value.href}>
        {children}
      </Link>
    ),
  },
};

export default function PortableText({
  value,
}: {
  value: PortableTextBlock | PortableTextBlock[];
}) {
  return (
    <div className="markdown">
      <BasePortableText  value={value} components={components} />
    </div>
  );
}
