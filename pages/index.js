import { NotionRenderer } from 'react-notion-x';
import { NotionAPI } from 'notion-client';

// 引入核心樣式
import 'react-notion-x/src/styles.css';

// 1. 這是前端渲染的組件（只負責看 recordMap 渲染畫面，不負責抓資料）
export default function Home({ recordMap }) {
  if (!recordMap) {
    return (
      <div style={{ textAlign: 'center', marginTop: '100px' }}>
        <h2>載入失敗 😢</h2>
        <p>請確認環境變數 `NOTION_PAGE_ID` 是否正確，且該 Notion 頁面已開啟公開分享。</p>
      </div>
    );
  }

  return (
    <div>
      <h1 style={{ textAlign: 'center', marginTop: '50px' }}>我的 Notion 个人网站</h1>
      <NotionRenderer recordMap={recordMap} fullPage={true} />
    </div>
  );
}

// 2. 這是伺服器端執行的函式（把 notion-client 鎖在後端執行，徹底解決 fs, dns 等錯誤）
export async function getStaticProps() {
  const notion = new NotionAPI();
  const pageId = process.env.NOTION_PAGE_ID;

  if (!pageId) {
    console.error("❌ 錯誤：找不到 process.env.NOTION_PAGE_ID");
    return { props: { recordMap: null } };
  }

  try {
    const recordMap = await notion.getPage(pageId);
    return {
      props: {
        recordMap,
      },
      revalidate: 60, // 每 60 秒在背景更新一次內容
    };
  } catch (error) {
    console.error("❌ 擷取 Notion 頁面失敗:", error);
    return { props: { recordMap: null } };
  }
}
