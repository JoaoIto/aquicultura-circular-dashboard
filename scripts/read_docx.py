import zipfile
import xml.etree.ElementTree as ET
import sys

def read_docx(path):
    with zipfile.ZipFile(path) as docx:
        tree = ET.XML(docx.read('word/document.xml'))
        text = []
        for elem in tree.iter():
            if elem.tag.endswith('}t'):
                if elem.text:
                    text.append(elem.text)
        return '\n'.join(text)

if __name__ == '__main__':
    with open('intro_text.txt', 'w', encoding='utf-8') as f:
        f.write(read_docx(sys.argv[1]))
