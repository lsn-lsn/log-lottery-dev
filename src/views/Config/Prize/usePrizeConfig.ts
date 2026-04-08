import type { IPrizeConfig } from '@/types/storeType'
import localforage from 'localforage'
import { cloneDeep } from 'lodash-es'
import { storeToRefs } from 'pinia'
import { onMounted, ref, watch } from 'vue'
import { useToast } from 'vue-toast-notification'
import i18n from '@/locales/i18n'
import useStore from '@/store'

export function usePrizeConfig() {
    const toast = useToast()
    const imageDbStore = localforage.createInstance({
        name: 'imgStore',
    })
    const prizeConfig = useStore().prizeConfig
    const globalConfig = useStore().globalConfig
    const { getPrizeConfig: localPrizeList, getCurrentPrize: currentPrize } = storeToRefs(prizeConfig)

    const { getImageList: localImageList } = storeToRefs(globalConfig)
    const imgList = ref<any[]>([])


    const prizeList = ref(cloneDeep(localPrizeList.value))
    const selectedPrize = ref<IPrizeConfig | null>()

    function selectPrize(item: IPrizeConfig) {
        selectedPrize.value = item
        selectedPrize.value.isUsedCount = 0
        selectedPrize.value.isUsed = false

        if (selectedPrize.value.separateCount.countList.length > 1) {
            return
        }
        selectedPrize.value.separateCount = {
            enable: true,
            countList: [
                {
                    id: '0',
                    count: item.count,
                    isUsedCount: 0,
                },
            ],
        }
    }

    function changePrizeStatus(item: IPrizeConfig) {
        item.isUsed ? item.isUsedCount = 0 : item.isUsedCount = item.count
        item.separateCount.countList = []
        item.isUsed = !item.isUsed
    }

    function changePrizePerson(item: IPrizeConfig) {
        // 1. 非负校验：count小于等于0时，清空分段并重置已使用人数，直接返回
        if (item.count <= 0) {
            item.separateCount.countList = [];
            item.isUsedCount = 0;
            return;
        }

        let indexPrize = -1;
        for (let i = 0; i < prizeList.value.length; i++) {
            if (prizeList.value[i].id === item.id) {
                indexPrize = i;
                break;
            }
        }
        if (indexPrize > -1) {
            // 3. 核心：自动生成 N 个 count:1 的分段（N = item.count）
            const fullOneSeparateList = Array.from({ length: item.count }).map((_, idx) => ({
                id: idx.toString(), // 分段id：0、1、2...（唯一即可）
                count: 1,           // 每个分段固定为1
                isUsedCount: 0,     // 初始已使用人数为0
            }));
            // 4. 给当前奖品赋值自动生成的分段列表
            prizeList.value[indexPrize].separateCount.countList = fullOneSeparateList;
            // 5. 保留原有已使用人数联动逻辑：已启用则同步count，未启用则置0
            prizeList.value[indexPrize].isUsed
                ? (prizeList.value[indexPrize].isUsedCount = prizeList.value[indexPrize].count)
                : (prizeList.value[indexPrize].isUsedCount = 0);
            // 6. 开启分段功能（避免后续逻辑识别不到，可选但建议加）
            prizeList.value[indexPrize].separateCount.enable = true;
        }
    }
    function submitData(value: any) {
        selectedPrize.value!.separateCount.countList = value
        selectedPrize.value = null
    }

    async function getImageDbStore() {
        const keys = await imageDbStore.keys()
        if (keys.length > 0) {
            imageDbStore.iterate((value, key) => {
                imgList.value.push({
                    key,
                    value,
                })
            })
        }
    }

    function delItem(item: IPrizeConfig) {
        // prizeConfig.deletePrizeConfig(item.id)
        prizeList.value = prizeList.value.filter(i => i.id !== item.id)
        toast.success(i18n.global.t('error.deleteSuccess'))
    }
    function addPrize() {
        const defaultPrizeCOnfig: IPrizeConfig = {
            id: new Date().getTime().toString(),
            name: i18n.global.t('data.prizeName'),
            sort: 0,
            isAll: false,
            count: 1,
            isUsedCount: 0,
            picture: {
                id: '',
                name: '',
                url: '',
            },
            separateCount: {
                enable: true, // 新增：默认开启分段
                countList: [ // 新增：默认生成1个count:1的分段（匹配默认count:1）
                    { id: '0', count: 1, isUsedCount: 0 }
                ],
            },
            desc: '',
            isUsed: false,
            isShow: true,
            frequency: 1,
        }
        prizeList.value.push(defaultPrizeCOnfig)
        toast.success(i18n.global.t('error.success'))
    }
    function resetDefault() {
        prizeConfig.resetDefault()
        prizeList.value = cloneDeep(localPrizeList.value)
        toast.success(i18n.global.t('error.success'))
    }
    async function delAll() {
        prizeList.value = []
        toast.success(i18n.global.t('error.success'))
    }
    onMounted(() => {
        getImageDbStore()
    })
    watch(() => prizeList.value, (val: IPrizeConfig[]) => {
        prizeConfig.setPrizeConfig(val)
    }, { deep: true })

    return {
        addPrize,
        resetDefault,
        delAll,
        delItem,
        prizeList,
        currentPrize,
        selectedPrize,
        submitData,
        changePrizePerson,
        changePrizeStatus,
        selectPrize,
        localImageList,
    }
}
