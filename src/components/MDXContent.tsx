// components/MDXContent.tsx
import * as runtime from "react/jsx-runtime";

const useMDXComponent = (code: string) => {
  // eslint-disable-next-line no-new-func
  const fn = new Function(code);
  return fn({ ...runtime }).default;
};

export function MDXContent({ code }: { code: string }) {
  const Component = useMDXComponent(code);
  return <Component />;
}
