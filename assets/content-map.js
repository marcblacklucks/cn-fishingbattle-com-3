// assets/content-map.js

const contentMap = {
  site: {
    url: "https://cn-fishingbattle.com",
    name: "捕鱼大作战",
    description: "捕鱼大作战攻略与内容分区导航"
  },
  sections: [
    {
      id: "guide",
      title: "新手攻略",
      tags: ["新手", "入门", "教程"],
      items: [
        { title: "捕鱼大作战新手入门", slug: "newbie-guide", tags: ["新手", "入门"] },
        { title: "基础玩法详解", slug: "basic-play", tags: ["玩法", "教程"] }
      ]
    },
    {
      id: "weapon",
      title: "武器图鉴",
      tags: ["武器", "炮台", "升级"],
      items: [
        { title: "捕鱼大作战炮台选择", slug: "cannon-guide", tags: ["炮台", "选择"] },
        { title: "武器升级路线", slug: "weapon-upgrade", tags: ["升级", "攻略"] }
      ]
    },
    {
      id: "fish",
      title: "鱼类百科",
      tags: ["鱼种", "分数", "BOSS"],
      items: [
        { title: "捕鱼大作战常见鱼种", slug: "fish-species", tags: ["鱼种", "分数"] },
        { title: "BOSS鱼攻略", slug: "boss-fish", tags: ["BOSS", "高分"] }
      ]
    },
    {
      id: "event",
      title: "活动专题",
      tags: ["活动", "限时", "奖励"],
      items: [
        { title: "捕鱼大作战限时活动", slug: "event-news", tags: ["活动", "限时"] },
        { title: "奖励领取指南", slug: "reward-guide", tags: ["奖励", "教程"] }
      ]
    }
  ]
};

function filterByTag(tag, sections) {
  const results = [];
  for (const section of sections) {
    const matchedItems = section.items.filter(item =>
      item.tags.some(t => t.toLowerCase().includes(tag.toLowerCase()))
    );
    if (matchedItems.length > 0) {
      results.push({
        sectionTitle: section.title,
        sectionId: section.id,
        items: matchedItems
      });
    }
  }
  return results;
}

function searchContent(keyword, sections) {
  const lowerKeyword = keyword.toLowerCase();
  const results = [];
  for (const section of sections) {
    const matchedItems = section.items.filter(item => {
      const titleMatch = item.title.toLowerCase().includes(lowerKeyword);
      const tagMatch = item.tags.some(t => t.toLowerCase().includes(lowerKeyword));
      const slugMatch = item.slug.toLowerCase().includes(lowerKeyword);
      return titleMatch || tagMatch || slugMatch;
    });
    if (matchedItems.length > 0) {
      results.push({
        sectionTitle: section.title,
        sectionId: section.id,
        items: matchedItems
      });
    }
  }
  return results;
}

function getAllTags(sections) {
  const tagSet = new Set();
  for (const section of sections) {
    for (const tag of section.tags) {
      tagSet.add(tag);
    }
    for (const item of section.items) {
      for (const tag of item.tags) {
        tagSet.add(tag);
      }
    }
  }
  return Array.from(tagSet).sort();
}

function getItemCount(sections) {
  let count = 0;
  for (const section of sections) {
    count += section.items.length;
  }
  return count;
}

function getSectionByTag(tag, sections) {
  const lowerTag = tag.toLowerCase();
  return sections.filter(section =>
    section.tags.some(t => t.toLowerCase().includes(lowerTag))
  );
}

const exampleSearch = searchContent("捕鱼大作战", contentMap.sections);
const exampleTagFilter = filterByTag("高分", contentMap.sections);
const allTags = getAllTags(contentMap.sections);
const totalItems = getItemCount(contentMap.sections);

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    contentMap,
    filterByTag,
    searchContent,
    getAllTags,
    getItemCount,
    getSectionByTag
  };
}