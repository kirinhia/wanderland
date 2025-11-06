import { NotionRenderer } from 'react-notion-x';
import { NotionAPI } from 'notion-client';
import 'react-notion-x/src/styles.css';

export default function Home() {
  const notion = new NotionAPI();
  const pageId = process.env.NOTION_PAGE_ID;

  return (
    <div>
      <h1 style={{ textAlign: 'center', marginTop: '50px' }}>我的 Notion 个人网站</h1>
      <NotionRenderer recordMap={notion.getPage(pageId)} />
    </div>
  );
}