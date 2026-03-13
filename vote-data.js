// 投票数据
let voteData = {
    best: [
        { id: 1, name: "川味小炒", votes: 156, image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=300&h=200&fit=crop" },
        { id: 2, name: "奶茶小站", votes: 234, image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=300&h=200&fit=crop" },
        { id: 3, name: "日式寿司店", votes: 189, image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=300&h=200&fit=crop" },
        { id: 4, name: "火锅店", votes: 167, image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=300&h=200&fit=crop" },
        { id: 5, name: "炸鸡炸串", votes: 145, image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=300&h=200&fit=crop" }
    ],
    price: [
        { id: 1, name: "青春食堂", votes: 289, image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=300&h=200&fit=crop" },
        { id: 6, name: "第二食堂", votes: 198, image: "https://images.unsplash.com/photo-1514326640560-7d063ef2aed5?w=300&h=200&fit=crop" },
        { id: 8, name: "煎饼果子摊", votes: 156, image: "https://images.unsplash.com/photo-1585237672813-70682309365a?w=300&h=200&fit=crop" },
        { id: 4, name: "老味道馄饨", votes: 134, image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=300&h=200&fit=crop" },
        { id: 7, name: "益禾堂", votes: 123, image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300&h=200&fit=crop" }
    ],
    service: [
        { id: 2, name: "青春食堂", votes: 178, image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=300&h=200&fit=crop" },
        { id: 11, name: "日式寿司店", votes: 167, image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=300&h=200&fit=crop" },
        { id: 9, name: "粤式茶餐厅", votes: 145, image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=300&h=200&fit=crop" },
        { id: 12, name: "意式披萨", votes: 134, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&h=200&fit=crop" },
        { id: 20, name: "星巴克", votes: 123, image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=300&h=200&fit=crop" }
    ],
    taste: [
        { id: 1, name: "川味小炒", votes: 312, image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=300&h=200&fit=crop" },
        { id: 4, name: "老味道馄饨", votes: 267, image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=300&h=200&fit=crop" },
        { id: 17, name: "卤肉饭", votes: 234, image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=300&h=200&fit=crop" },
        { id: 5, name: "韩式烤肉", votes: 189, image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=300&h=200&fit=crop" },
        { id: 16, name: "火锅店", votes: 178, image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=300&h=200&fit=crop" }
    ]
};

let currentVoteCategory = 'best';
let userVotes = {};