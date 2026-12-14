export function getWebGLContext(
  isSafari12?: boolean,
  failIfMajorPerformanceCaveat = false
) {
  const attributes: WebGLContextAttributes = {
    alpha: false,
    antialias: false,
    depth: false,
    failIfMajorPerformanceCaveat,
    powerPreference: 'high-performance',
    stencil: false,
  };

  // Workaround for Safari 12, which otherwise crashes with powerPreference set
  // to high-performance: https://github.com/pmndrs/detect-gpu/issues/5
  if (isSafari12) {
    delete attributes.powerPreference;
  }

  const canvas = window.document.createElement('canvas');
  const context = canvas.getContext('webgl', attributes) ?? undefined;

  if (
    !context &&
    window.self !== window.top &&
    navigator.userAgent.includes('Firefox/')
  ) {
    console.warn(
      'detect-gpu: WebGL context creation failed in a Firefox iframe. ' +
        'Firefox anti-fingerprinting or iframe restrictions may disable WebGL; ' +
        'provide a non-WebGL fallback. See https://github.com/pmndrs/detect-gpu/issues/64'
    );
  }

  return context;
}
