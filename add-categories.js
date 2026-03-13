const fs = require('fs');
let content = fs.readFileSync('data.js', 'utf8');

// 为所有没有category的商家添加
const rules = [
    { name: '一点点', category: 'drink' },
    { name: '喜茶', category: 'drink' },
    { name: '炸鸡', category: 'bbq' },
    { name: '烧烤', category: 'bbq' },
    { name: '烤肉', category: 'korean' },
    { name: '火锅', category: 'hotpot' },
    { name: '串串', category: 'hotpot' },
    { name: '寿司', category: 'japanese' },
    { name: '披萨', category: 'western' },
    { name: '汉堡', category: 'western' },
    { name: '甜点', category: 'dessert' },
    { name: '奶茶', category: 'drink' },
    { name: '茶饮', category: 'drink' },
    { name: '煎饼', category: 'snack' },
    { name: '馄饨', category: 'snack' },
    { name: '包子', category: 'snack' },
    { name: '汤', category: 'chinese' },
    { name: '食堂', category: 'chinese' },
    { name: '馆', category: 'chinese' },
    { name: '餐厅', category: 'chinese' },
    { name: '店', category: 'chinese' },
];

// 查找所有需要添加category的位置
const lines = content.split('\n');
let output = [];

for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    output.push(line);

    // 检查是否是类型行且下一行不是category
    if (line.match(/^\s*type: ".*",$/)) {
        const nextLine = lines[i + 1];
        // 如果下一行不是category，添加category
        if (nextLine && !nextLine.match(/^\s*category: ".*",$/)) {
            // 根据name推断category
            for (let j = i; j >= Math.max(0, i - 20); j--) {
                const nameMatch = lines[j].match(/name: "([^"]+)"/);
                if (nameMatch) {
                    const name = nameMatch[1];
                    let category = 'chinese'; // 默认

                    for (const rule of rules) {
                        if (name.includes(rule.name)) {
                            category = rule.category;
                            break;
                        }
                    }

                    // 输出category行
                    output.push('        category: "' + category + '",');
                    break;
                }
            }
        }
    }
}

fs.writeFileSync('data.js', output.join('\n'), 'utf8');
console.log('Categories added successfully');
