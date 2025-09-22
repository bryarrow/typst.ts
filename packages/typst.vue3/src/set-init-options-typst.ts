import { $typst } from '@myriaddreamin/typst.ts';

let inited = false;

export default () => {
  if (!inited) {
    $typst.setCompilerInitOptions({
      beforeBuild: [],
      getModule: () =>
        'https://cdn.jsdelivr.net/npm/@myriaddreamin/typst-ts-web-compiler/pkg/typst_ts_web_compiler_bg.wasm',
    });

    $typst.setRendererInitOptions({
      beforeBuild: [],
      getModule: () =>
        'https://cdn.jsdelivr.net/npm/@myriaddreamin/typst-ts-renderer/pkg/typst_ts_renderer_bg.wasm',
    });
    inited = true;
  }
};
