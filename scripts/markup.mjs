// This processes the project's static body, not arbitrary uploaded HTML.
// updateControls supplies the initial hint before the first animation frame.
export function minifyGameBody(body){
 return body.replace(/<!--[\s\S]*?-->/g,'')
  // Website transport controls are outside the standalone game archive.
  .replace(/<a\b[^>]*\bdata-web-only\b[^>]*>[\s\S]*?<\/a>/g,'')
  .replace(/(<span class="controlhint">)[^<]*(<\/span>)/,'$1$2')
  .replace(/(\s[\w-]+)="([A-Za-z0-9_:-]+)"/g,'$1=$2')
  .replace(/>\s+</g,'><').trim();
}

// The explicit body is needed by the synchronous unpacker. HTML permits the
// closing body/html tags to be omitted at EOF; charset and viewport stay explicit.
export function standalonePage(script){
 return '<!doctype html><html lang=en><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover"><title>Expedition 33</title><body><script>'
  +script.replace(/<\/script/gi,'<\\/script')+'</script>';
}
