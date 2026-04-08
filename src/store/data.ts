import type { IPersonConfig, IPrizeConfig } from '@/types/storeType'
import { id } from 'zod/v4/locales'

const originUrl = 'https://to2026.xyz'
type IPersonConfigWithoutUuid = Omit<IPersonConfig, 'uuid'>
export const defaultPersonList = <IPersonConfigWithoutUuid[]>
    [
         { uid: 'U100156013', name: '海瑞', department: '大臣', identity: '淳安知县', avatar: 'https://img1.baidu.com/it/u=2165937980,813753762&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=500', x: 13, y: 1, id: 12, isWin: false, createTime: 'Tue Jan 09 2024 23:20:07 GMT+0800 (China Standard Time)', updateTime: 'Tue Jan 09 2024 23:20:07 GMT+0800 (China Standard Time)', prizeName: [], prizeTime: [], prizeId: [] },
        { uid: 'U100156014', name: '何茂才', department: '大臣', identity: '浙江布政使兼按察使', avatar: 'https://img1.baidu.com/it/u=2165937980,813753762&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=500', x: 14, y: 1, id: 13, isWin: false, createTime: 'Tue Jan 09 2024 23:20:07 GMT+0800 (China Standard Time)', updateTime: 'Tue Jan 09 2024 23:20:07 GMT+0800 (China Standard Time)', prizeName: [], prizeTime: [], prizeId: [] },
        { uid: 'U100156015', name: '郑泌昌', department: '大臣', identity: '浙江巡抚', avatar: 'https://img1.baidu.com/it/u=2165937980,813753762&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=500', x: 15, y: 1, id: 14, isWin: false, createTime: 'Tue Jan 09 2024 23:20:07 GMT+0800 (China Standard Time)', updateTime: 'Tue Jan 09 2024 23:20:07 GMT+0800 (China Standard Time)', prizeName: [], prizeTime: [], prizeId: [] },
        { uid: 'U100156016', name: '王用汲', department: '大臣', identity: '建德知县', avatar: 'https://img1.baidu.com/it/u=2165937980,813753762&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=500', x: 16, y: 1, id: 15, isWin: false, createTime: 'Tue Jan 09 2024 23:20:07 GMT+0800 (China Standard Time)', updateTime: 'Tue Jan 09 2024 23:20:07 GMT+0800 (China Standard Time)', prizeName: [], prizeTime: [], prizeId: [] },
      ]

export const defaultMusicList = [
    {
        id: `Geoff Knorr - China (The Industrial Era).ogg${new Date().getTime().toString()}`,
        name: 'Geoff Knorr - China (The Industrial Era).ogg',
        url: `${originUrl}/resource/audio/Geoff Knorr - China (The Industrial Era).ogg`,
    },
    {
        id: `Geoff Knorr&Phill Boucher - China (The Atomic Era).ogg${new Date().getTime().toString()}`,
        name: 'Geoff Knorr&Phill Boucher - China (The Atomic Era).ogg',
        url: `${originUrl}/resource/audio/Geoff Knorr&Phill Boucher - China (The Atomic Era).ogg`,
    },
    {
        id: `Radetzky March.mp3${new Date().getTime().toString()}`,
        name: 'Radetzky March.mp3',
        url: `${originUrl}/resource/audio/Radetzky March.mp3`,
    },
    {
        id: `Shanghai.mp3${new Date().getTime().toString()}`,
        name: 'Shanghai.mp3',
        url: `${originUrl}/resource/audio/Shanghai.mp3`,
    },
    {
        id: `Waltz No.2.mp3${new Date().getTime().toString()}`,
        name: 'Waltz No.2.mp3',
        url: `${originUrl}/resource/audio/Waltz No.2.mp3`,
    },
    {
        id: `WildChinaTheme.mp3${new Date().getTime().toString()}`,
        name: 'WildChinaTheme.mp3',
        url: `${originUrl}/resource/audio/WildChinaTheme.mp3`,
    },
    {
        id: `边程&房东的猫 - 美好事物-再遇少年.ogg${new Date().getTime().toString()}`,
        name: '边程&房东的猫 - 美好事物-再遇少年.ogg',
        url: `${originUrl}/resource/audio/边程&房东的猫 - 美好事物-再遇少年.ogg`,
    },
    {
        id: `大乔小乔 - 相见难别亦难.ogg${new Date().getTime().toString()}`,
        name: '大乔小乔 - 相见难别亦难.ogg',
        url: `${originUrl}/resource/audio/大乔小乔 - 相见难别亦难.ogg`,
    },
    {
        id: `你要跳舞吗-新裤子.mp3${new Date().getTime().toString()}`,
        name: '你要跳舞吗-新裤子.mp3',
        url: `${originUrl}/resource/audio/你要跳舞吗-新裤子.mp3`,
    },
    {
        id: `生命-声音玩具.mp3${new Date().getTime().toString()}`,
        name: '生命-声音玩具.mp3',
        url: `${originUrl}/resource/audio/生命-声音玩具.mp3`,
    },
    {
        id: `与非门 - Happy New Year.ogg${new Date().getTime().toString()}`,
        name: '与非门 - Happy New Year.ogg',
        url: `${originUrl}/resource/audio/与非门 - Happy New Year.ogg`,
    },

]
// 改造后默认奖品列表（金额倒序+指定个数+自动生成分段）
export const defaultPrizeList = <IPrizeConfig[]>[
    {
        id: '005',
        name: '三等奖100',
        sort: 5,
        isAll: false,
        count: 10,
        isUsedCount: 0,
        separateCount: {
            enable: true,
            countList: [
                { id: '0', count: 1, isUsedCount: 0 },
                { id: '1', count: 1, isUsedCount: 0 },
                { id: '2', count: 1, isUsedCount: 0 },
                { id: '3', count: 1, isUsedCount: 0 },
                { id: '4', count: 1, isUsedCount: 0 },
                { id: '5', count: 1, isUsedCount: 0 },
                { id: '6', count: 1, isUsedCount: 0 },
                { id: '7', count: 1, isUsedCount: 0 },
                { id: '8', count: 1, isUsedCount: 0 },
                { id: '9', count: 1, isUsedCount: 0 }
            ]
        },
        desc: '三等奖100',
        isShow: true,
        isUsed: false,
        frequency: 1,
    },
    {
        id: '004',
        name: '二等奖200',
        sort: 4,
        isAll: false,
        count: 2, // 个数：2
        isUsedCount: 0,
        separateCount: {
            enable: true,
            countList: [{ id: '0', count: 1, isUsedCount: 0 },
                { id: '1', count: 1, isUsedCount: 0 }]
        },
        desc: '二等奖200',
        isShow: true,
        isUsed: false,
        frequency: 1,
    },
    {
        id: '003',
        name: '一等奖500',
        sort: 3,
        isAll: false,
        count: 1, // 个数：1
        isUsedCount: 0,
        separateCount: {
            enable: true,
            countList: [{ id: '0', count: 1, isUsedCount: 0 }] // 1个=1段count:1
        },
        desc: '一等奖500',
        isShow: true,
        isUsed: false,
        frequency: 1,
    },
    {
        id: '001',
        name: '特等奖800', // 奖项名
        sort: 1, // 排序（和倒序一致，1=最高）
        isAll: false,
        count: 1, // 个数：1
        isUsedCount: 0,
        separateCount: {
            enable: true, // 开启分段
            countList: [{ id: '0', count: 1, isUsedCount: 0 }] // 1个=1段count:1
        },
        desc: '特等奖800',
        isShow: true,
        isUsed: false,
        frequency: 1,
    },
    {
        id: '006',
        name: '嘉宾奖300',
        sort: 2,
        isAll: false,
        count: 3, // 个数：1
        isUsedCount: 0,
        separateCount: {
            enable: true,
            countList: [
                { id: '0', count: 1, isUsedCount: 0 },
                { id: '0', count: 1, isUsedCount: 0 },
                { id: '1', count: 1, isUsedCount: 0 }
            ]
        },
        desc: '嘉宾奖300',
        isShow: true,
        isUsed: false,
        frequency: 1,
    },
    {
        id: '002',
        name: '幸运奖600',
        sort: 2,
        isAll: false,
        count: 1,
        isUsedCount: 0,
        separateCount: {
            enable: true,
            countList: [{ id: '0', count: 1, isUsedCount: 0 }] // 1个=1段count:1
        },
        desc: '幸运奖600',
        isShow: true,
        isUsed: false,
        frequency: 1,
    },
]
export const defaultCurrentPrize = <IPrizeConfig>{
    id: '001',
    name: '特等奖800',
    sort: 1,
    isAll: false,
    count: 1,
    isUsedCount: 0,
    separateCount: {
        enable: true,
        countList: [{ id: '0', count: 1, isUsedCount: 0 }]
    },
    desc: '特等奖800',
    isShow: true,
    isUsed: false,
    frequency: 1,
}
export const defaultTemporaryPrize = <IPrizeConfig>{
    id: '',
    name: '',
    sort: 0,
    isAll: false,
    count: 1,
    isUsedCount: 0,
    picture: {
        id: '-1',
        name: '',
        url: '',
    },
    separateCount: {
        enable: true,
        countList: [],
    },
    desc: '',
    isShow: false,
    isUsed: false,
    frequency: 1,
}

export const defaultImageList = [
    {
        id: '0',
        name: '一等奖',
        url: `${originUrl}/resource/image/image1.png`,
    },
    {
        id: '1',
        name: '二等奖',
        url: `${originUrl}/resource/image/image2.png`,
    },
    {
        id: '2',
        name: '三等奖',
        url: `${originUrl}/resource/image/image3.png`,
    },
    {
        id: '3',
        name: '超级奖',
        url: `${originUrl}/resource/image/image4.png`,
    },
    {
        id: '4',
        name: '特别奖',
        url: `${originUrl}/resource/image/image5.png`,
    },
]
export const defaultPatternList = [21, 38, 55, 54, 53, 70, 87, 88, 89, 23, 40, 57, 74, 91, 92, 76, 59, 42, 25, 24, 27, 28, 29, 46, 63, 62, 61, 78, 95, 96, 97, 20, 19, 31, 48, 66, 67, 84, 101, 100, 32, 33, 93, 65, 82, 99]

export const defaultServerHostList = [
    {
        id: 'default',
        name: '默认服务器',
        value: 'default',
        host: 'https://to2026.xyz:8080',
    },
    {
        id: 'local',
        name: '本地服务器',
        value: 'local',
        host: 'http://127.0.0.1:8080',
    },
    {
        id: 'custom',
        name: '自定义服务器',
        value: 'custom',
        host: '',
    },
]
