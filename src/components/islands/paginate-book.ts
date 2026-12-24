// Reparte el texto de una sección en tantas hojas como haga falta: ninguna hoja se corta ni necesita scroll.
// Mide con los mismos estilos del libro, así sirve para cualquier pantalla, idioma o texto nuevo.
export function paginateSection(html: string, title: string): string[] {
  const frame = document.createElement('div');
  frame.className = 'bookframe book-measure';
  frame.setAttribute('aria-hidden', 'true');
  frame.innerHTML = '<div class="pg"><div class="pgc"><div class="kbig"></div><div class="pbody"></div><div class="pfoot">❧</div></div></div>';
  document.body.append(frame);
  const page = frame.querySelector<HTMLElement>('.pgc')!;
  const body = frame.querySelector<HTMLElement>('.pbody')!;
  frame.querySelector('.kbig')!.textContent = title;
  const source = document.createElement('div');
  source.innerHTML = html;

  const sheets: string[] = [];
  const path: Element[] = [];
  let holder: Element = body;
  const fits = () => page.scrollHeight <= page.clientHeight;
  const hasText = () => Boolean(body.textContent?.trim() || body.querySelector('img'));
  const openPath = () => {
    holder = body;
    for (const element of path) {
      const shell = element.cloneNode(false) as Element;
      holder.append(shell);
      holder = shell;
    }
  };
  const newSheet = () => {
    if (hasText()) sheets.push(body.innerHTML);
    body.replaceChildren();
    openPath();
  };
  const add = (text: string) => {
    const node = document.createTextNode(text);
    holder.append(node);
    if (fits()) return true;
    node.remove();
    return false;
  };
  const placeText = (text: string) => {
    for (const sentence of text.match(/[^.!?]+[.!?]+["”»)]*\s*|[^.!?]+$|[.!?]+\s*/g) ?? [text]) {
      if (add(sentence)) continue;
      if (hasText()) newSheet();
      if (add(sentence)) continue;
      for (const word of sentence.match(/\S+\s*/g) ?? []) {
        if (add(word)) continue;
        newSheet();
        holder.append(document.createTextNode(word));
      }
    }
  };
  const place = (node: Node) => {
    const copy = node.cloneNode(true);
    holder.append(copy);
    if (fits()) return;
    copy.parentNode?.removeChild(copy);
    if (node.nodeType === Node.TEXT_NODE) {
      placeText(node.textContent ?? '');
      return;
    }
    if (!(node instanceof Element)) return;
    // Una imagen va con su epígrafe en la misma hoja y, si es muy alta, se achica hasta entrar.
    if (node.tagName === 'FIGURE' || node.tagName === 'IMG') {
      if (hasText()) newSheet();
      const block = node.cloneNode(true) as HTMLElement;
      holder.append(block);
      const image = block instanceof HTMLImageElement ? block : block.querySelector('img');
      const width = Number(image?.getAttribute('width'));
      for (let scale = .95; image && width && !fits() && scale >= .4; scale -= .05) {
        image.style.width = `${Math.round(width * scale)}px`;
      }
      if (fits() || !(node.childNodes.length)) return;
      block.remove();
    }
    // Un enlace entero pasa a la hoja siguiente en vez de partirse.
    if (node.tagName === 'A' || !node.childNodes.length) {
      newSheet();
      holder.append(node.cloneNode(true));
      return;
    }
    const parent = path.length;
    path.push(node);
    const shell = node.cloneNode(false) as Element;
    holder.append(shell);
    holder = shell;
    for (const child of Array.from(node.childNodes)) place(child);
    path.length = parent;
    holder = holder.parentElement ?? body;
  };

  for (const child of Array.from(source.childNodes)) place(child);
  if (hasText()) sheets.push(body.innerHTML);
  frame.remove();
  return sheets.length ? sheets : [html];
}
