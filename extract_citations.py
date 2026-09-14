import re
import xml.etree.ElementTree as ET

# Namespace map
ns = {
    'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main',
    'r': 'http://schemas.openxmlformats.org/officeDocument/2006/relationships',
}

tree = ET.parse(r'E:\Desktop\unpacked_citation\word\document.xml')
root = tree.getroot()

# Get all paragraphs
paragraphs = root.findall('.//w:p', ns)

# For each paragraph, extract text and find citations
citation_contexts = []

for p_idx, para in enumerate(paragraphs):
    # Get all runs in order
    runs = para.findall('.//w:r', ns)
    para_text_parts = []
    has_citation = False

    for run in runs:
        # Check for field chars (citations in Word fields)
        fld_chars = run.findall('.//w:fldChar', ns)
        instr_texts = run.findall('.//w:instrText', ns)
        # Check for plain text with citation patterns
        t_elements = run.findall('.//w:t', ns)

        for t in t_elements:
            text = t.text if t.text else ''
            para_text_parts.append(text)
            if re.search(r'\[\d+[,\-\d\s]*\]', text):
                has_citation = True

    if has_citation:
        full_text = ''.join(para_text_parts)
        citations = re.findall(r'\[\d+[,\-\d\s]*\]', full_text)

        # Get surrounding context
        context = full_text

        # Also check if this paragraph contains field-based citations
        for run in runs:
            fld_results = run.findall('.//w:fldChar', ns)
            t_texts = [t.text for t in run.findall('.//w:t', ns) if t.text]
            for tt in t_texts:
                if re.search(r'\[\d+\]', tt):
                    if tt not in citations:
                        citations.append(tt)

        citation_contexts.append({
            'para_idx': p_idx,
            'context': context[:200] if context else '(empty)',
            'citations': citations
        })

# Print results
print(f"Found {len(citation_contexts)} paragraphs with citations\n")
for i, item in enumerate(citation_contexts):
    citations_str = ', '.join(item['citations'])
    print(f"--- 引用序号 {citations_str} ---")
    print(f"位置: 段落 #{item['para_idx']}")
    print(f"上下文: {item['context'][:300]}")
    print()
