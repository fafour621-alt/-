// 论坛数据
let forumPosts = [
    {
        id: 1,
        title: "川味小炒的水煮鱼真的太好吃了！",
        content: "今天去吃了川味小炒，他们的水煮鱼简直是绝绝子！鱼肉鲜嫩，麻辣味刚好，吃完还想再来一份。强烈推荐给喜欢川菜的同学！\n\n价格也很实惠，25-35元就能吃到饱，性价比超高。",
        author: "张同学",
        role: "student",
        type: "food",
        time: "2小时前",
        likes: 45,
        comments: [
            { author: "李同学", content: "我也去过，确实很好吃！", time: "1小时前" },
            { author: "王同学", content: "下次试试回锅肉，听说也不错", time: "30分钟前" }
        ]
    },
    {
        id: 2,
        title: "【商家福利】川味小炒本周周末八折优惠",
        content: "各位同学好！川味小炒本周周末（周六、周日）全场菜品八折优惠！欢迎大家光临品尝！\n\n地址：A大东门美食街\n营业时间：10:00-22:00",
        author: "川味小炒",
        role: "merchant",
        type: "merchant",
        time: "5小时前",
        likes: 128,
        comments: [
            { author: "张同学", content: "太棒了，周末约朋友一起去！", time: "4小时前" },
            { author: "赵同学", content: "老板大气！", time: "3小时前" }
        ]
    },
    {
        id: 3,
        title: "希望能增加更多素食选择",
        content: "作为一名素食主义者，发现大学城周边的素食餐厅比较少，希望食堂和一些餐厅能增加更多素食菜品的选择。\n\n特别是在A大一食堂和二食堂，希望能有专门的素食窗口。",
        author: "林同学",
        role: "student",
        type: "feedback",
        time: "1天前",
        likes: 89,
        comments: [
            { author: "陈同学", content: "支持！我也是素食主义者", time: "1天前" },
            { author: "A大后勤处", content: "感谢反馈，我们会认真考虑", time: "20小时前" }
        ]
    },
    {
        id: 4,
        title: "日式寿司店新推出季节限定套餐",
        content: "日式寿司店本月推出春季限定套餐，包含时令食材制作的三文鱼寿司、寿喜烧牛肉等。套餐价格68元，性价比很高！\n\n店内环境优雅，适合约会或小聚。欢迎同学们来品尝！",
        author: "日式寿司店",
        role: "merchant",
        type: "merchant",
        time: "2天前",
        likes: 156,
        comments: [
            { author: "许同学", content: "已经去吃过，三文鱼超新鲜！", time: "2天前" },
            { author: "魏同学", content: "周末和对象去试试", time: "1天前" }
        ]
    },
    {
        id: 5,
        title: "分享一下我的隐藏美食清单",
        content: "在大学城混迹三年，给大家推荐一些隐藏美食：\n\n1. C大西门的卤肉饭，老板是台湾人，味道正宗\n2. B大北门的麻辣烫，晚上12点还有，夜宵首选\n3. D大西门的粤式茶餐厅，下午茶便宜又好吃\n4. A大东门的煎饼果子，现摊的最好吃\n\n欢迎补充！",
        author: "周同学",
        role: "student",
        type: "food",
        time: "3天前",
        likes: 234,
        comments: [
            { author: "吴同学", content: "收藏了！", time: "3天前" },
            { author: "郑同学", content: "卤肉饭我也推荐！", time: "2天前" },
            { author: "冯同学", content: "我也来补充一个：C大北门的炸鸡", time: "1天前" }
        ]
    }
];

let nextPostId = 6;