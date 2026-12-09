#!/usr/bin/env node
/**
 * 零外部依赖：解析公开仓库 Shonee/issues-blog 全部开放 Issues（过滤 Pull Requests），
 * 结合 manifest.json（如存在），按创建时间倒序自动生成 README.md 博客文章列表与双跳转地址。
 */
import fs from 'node:fs';
import path from 'node:path';

const REPO = process.env.PUBLIC_REPO || process.env.GITHUB_REPOSITORY || 'Shonee/issues-blog';
const TOKEN = process.env.GITHUB_TOKEN || '';
const SITE_URL = (process.env.SITE_URL || '').replace(/\/+$/, '');
const DRY_RUN = process.argv.includes('--dry-run');

function escapePipe(text) {
  return String(text || '')
    .replace(/\|/g, '\\|')
    .replace(/\r?\n/g, ' ')
    .trim();
}

function readManifestIfExists(cwd) {
  const p = path.join(cwd, 'manifest.json');
  if (!fs.existsSync(p)) return null;
  try {
    return JSON.parse(fs.readFileSync(p, 'utf8'));
  } catch {
    return null;
  }
}

async function fetchAllOpenPublicIssues(repo, token) {
  const all = [];
  let page = 1;
  while (true) {
    const url = `https://api.github.com/repos/${repo}/issues?state=open&per_page=100&page=${page}&sort=created&direction=desc`;
    const res = await fetch(url, {
      headers: {
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
        'User-Agent': 'issues-blog-readme-bot',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });
    if (!res.ok) {
      const txt = await res.text().catch(() => '');
      throw new Error(`Failed to fetch issues (${res.status}): ${txt.slice(0, 300)}`);
    }
    const batch = await res.json();
    if (!Array.isArray(batch) || batch.length === 0) break;
    // GitHub Issues REST API 会包含 PR，必须过滤
    for (const item of batch) {
      if (!item.pull_request) all.push(item);
    }
    if (batch.length < 100) break;
    page += 1;
  }
  return all;
}

function buildBlogLink(manifestPost, canonicalOrigin) {
  if (!manifestPost || !canonicalOrigin) return null;
  if (manifestPost.contentType === 'hub') {
    const segs = [...(manifestPost.seriesPath || []), manifestPost.slug];
    return `${canonicalOrigin}/guides/${segs.join('/')}`;
  }
  if (manifestPost.contentType === 'guide' && (manifestPost.seriesPath || []).length > 0) {
    return `${canonicalOrigin}/guides/${[...manifestPost.seriesPath, manifestPost.slug].join('/')}`;
  }
  return `${canonicalOrigin}/blog/${manifestPost.slug}`;
}

export function renderPublicBlogReadme({ repo, issues, manifest, siteUrlOverride, generatedAt }) {
  const dateStr = (generatedAt || new Date().toISOString()).slice(0, 10);
  const siteTitle = manifest?.site?.title || "Shonee's Blog";
  const siteDesc = manifest?.site?.description || '技术笔记、系统架构与工具实践';
  const canonicalOrigin = (siteUrlOverride || manifest?.site?.canonicalOrigin || '').replace(/\/+$/, '');

  const manifestByIssue = new Map();
  for (const p of manifest?.posts || []) {
    manifestByIssue.set(p.publicIssueNumber, p);
  }

  // 严格按创建时间倒序（同时间按 Issue 编号倒序）
  const sorted = [...issues].sort(
    (a, b) => String(b.created_at).localeCompare(String(a.created_at)) || b.number - a.number
  );

  // 过滤独立功能页（page:about / page:friends）不计入文章流
  const articles = sorted.filter((i) => {
    const names = (i.labels || []).map((l) => (typeof l === 'string' ? l : l.name));
    return !names.includes('type:page') && !names.includes('page:about') && !names.includes('page:friends');
  });

  const pinned = articles.filter((i) =>
    (i.labels || []).some((l) => (typeof l === 'string' ? l : l.name) === 'pin:top')
  );

  const lines = [
    `# ${siteTitle}`,
    '',
    siteDesc,
    '',
    ...(canonicalOrigin ? [`- **博客主站**：${canonicalOrigin}`] : []),
    `- **RSS 订阅**：[feed.xml](./feed.xml) · **索引契约**：[manifest.json](./manifest.json) · **全部讨论**：[GitHub Issues](https://github.com/${repo}/issues)`,
    `- **文章总数**：**${articles.length}** 篇（最近自动更新：\`${dateStr}\`）`,
    '',
  ];

  if (pinned.length > 0) {
    lines.push('## 精选置顶', '');
    for (const item of pinned) {
      const mPost = manifestByIssue.get(item.number);
      const blogUrl = buildBlogLink(mPost, canonicalOrigin);
      const jump = blogUrl ? `（[博客阅读](${blogUrl}) · [Issue #${item.number}](${item.html_url})）` : `（[Issue #${item.number}](${item.html_url})）`;
      lines.push(`- \`${item.created_at.slice(0, 10)}\` · **${item.title}** ${jump}`);
    }
    lines.push('');
  }

  lines.push('## 最新博客文章（按创建时间倒序）', '');
  if (articles.length === 0) {
    lines.push('_暂无已公开发布的文章。在私有总控台 `Shonee/issues-blog-cms` 为文章打标 `status:published` 后将自动同步至此。_', '');
  } else {
    lines.push('| 日期 | 文章标题 | 跳转地址 | 标签 | 评论 |');
    lines.push('| --- | --- | --- | --- | --- |');
    for (const item of articles) {
      const mPost = manifestByIssue.get(item.number);
      const blogUrl = buildBlogLink(mPost, canonicalOrigin);
      const labels = (item.labels || [])
        .map((l) => (typeof l === 'string' ? l : l.name))
        .filter((n) => !n.startsWith('type:') && n !== 'pin:top');
      const labelStr = labels.length > 0 ? labels.map((l) => `\`${l.replace(/^topic:/, '')}\``).join(' ') : '—';
      const links = blogUrl
        ? `[博客阅读](${blogUrl}) · [Issue #${item.number}](${item.html_url})`
        : `[Issue #${item.number}](${item.html_url})`;
      lines.push(
        `| \`${item.created_at.slice(0, 10)}\` | [${escapePipe(item.title)}](${item.html_url}) | ${links} | ${labelStr} | 💬 ${item.comments ?? 0} |`
      );
    }
    lines.push('');
  }

  // 专题目录（如 manifest.json 中有 Sub-issues 树）
  if (Array.isArray(manifest?.seriesTree) && manifest.seriesTree.length > 0) {
    lines.push('## 专题手册（Sub-issues）', '');
    const walk = (nodes, depth) => {
      for (const n of nodes) {
        const indent = '  '.repeat(depth);
        const issueUrl = `https://github.com/${repo}/issues/${n.issueNumber}`;
        const mPost = manifestByIssue.get(n.issueNumber);
        const blogUrl = buildBlogLink(mPost, canonicalOrigin);
        const extra = blogUrl ? ` · [博客阅读](${blogUrl})` : '';
        lines.push(`${indent}- [${n.title}](${issueUrl})${extra}`);
        if (Array.isArray(n.children) && n.children.length > 0) walk(n.children, depth + 1);
      }
    };
    walk(manifest.seriesTree, 0);
    lines.push('');
  }

  // 按主题分组索引（倒序）
  const byTopic = new Map();
  for (const item of articles) {
    const labels = (item.labels || [])
      .map((l) => (typeof l === 'string' ? l : l.name))
      .filter((n) => n.startsWith('topic:') || (!n.startsWith('type:') && n !== 'pin:top'));
    for (const raw of labels) {
      const key = raw.replace(/^topic:/, '');
      if (!byTopic.has(key)) byTopic.set(key, []);
      byTopic.get(key).push(item);
    }
  }

  if (byTopic.size > 0) {
    lines.push('## 按主题分类（倒序）', '');
    const sortedTopics = [...byTopic.entries()].sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]));
    for (const [topic, list] of sortedTopics) {
      lines.push(`<details><summary><strong>#${topic}</strong>（${list.length} 篇）</summary>`, '');
      for (const item of list) {
        lines.push(`- \`${item.created_at.slice(0, 10)}\` · [${item.title}](${item.html_url})`);
      }
      lines.push('', '</details>', '');
    }
  }

  return `${lines.join('\n').trim()}\n`;
}

async function main() {
  const cwd = process.cwd();
  const manifest = readManifestIfExists(cwd);
  const issues = await fetchAllOpenPublicIssues(REPO, TOKEN);
  const markdown = renderPublicBlogReadme({
    repo: REPO,
    issues,
    manifest,
    siteUrlOverride: SITE_URL,
  });

  if (DRY_RUN) {
    console.log(`[dry-run] 已从 ${REPO} 解析 ${issues.length} 条公开 Issues，README 长度 ${markdown.length} 字符。`);
    return;
  }

  const outPath = path.join(cwd, 'README.md');
  fs.writeFileSync(outPath, markdown, 'utf8');
  console.log(`已更新 ${outPath}（共解析 ${issues.length} 条公开 Issues）。`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
