import ts from 'typescript';

export function contentLiterals(source, filename = 'page.tsx') {
  const file = ts.createSourceFile(filename, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const content = [];
  const normalize = value => value.replace(/\s+/g, ' ').trim();
  const ignoredAttributes = new Set(['className', 'style', 'key']);
  const presentationProperties = new Set(['className', 'style', 'color', 'background', 'borderColor', 'boxShadow', 'fontFamily', 'transition', 'transform']);
  function visit(node) {
    if (ts.isImportDeclaration(node)) return;
    if (ts.isJsxAttribute(node) && ignoredAttributes.has(node.name.getText(file))) return;
    if (ts.isPropertyAssignment(node) && presentationProperties.has(node.name.getText(file).replace(/['"]/g, ''))) return;
    if (ts.isJsxText(node)) {
      const value = normalize(node.text);
      if (value) content.push(value);
    } else if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
      const value = normalize(node.text);
      if (value) content.push(value);
    } else if (ts.isTemplateHead(node) || ts.isTemplateMiddle(node) || ts.isTemplateTail(node)) {
      const value = normalize(node.text);
      if (value) content.push(value);
    }
    ts.forEachChild(node, visit);
  }
  visit(file);
  return content;
}

export function missingContent(before, after) {
  const available = new Map();
  after.forEach(value => available.set(value, (available.get(value) || 0) + 1));
  const missing = [];
  before.forEach(value => {
    const count = available.get(value) || 0;
    if (count) available.set(value, count - 1);
    else missing.push(value);
  });
  return missing;
}
