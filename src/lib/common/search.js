import { reactive } from 'vue'

export class SingleSearch {
  constructor(optionsParam = []) {
    this.options = reactive(
      optionsParam.map((opt, i) => {
        return {
          ...opt,
          selected: !i,
          value: '',
          ...(opt.type === 'select' && { options: [] }),
        }
      })
    )
    this.model = reactive({
      submit: {},
      update: () => {
        const selected = this.options.find(option => option.selected)
        switch (selected.type) {
          case 'text':
            this.model.submit = { [selected.code]: selected.value }
            break
          case 'select':
            this.model.submit = {
              [selected.code]: selected.options
                .filter(option => option.selected)
                .map(option => option.value)
                .join(','),
            }
            break
        }
      },
    })

    this.initSelectOptions()
  }

  async initSelectOptions() {
    for (let i = 0; i < this.options.length; i++) {
      const item = this.options[i]
      if (item.type === 'select') {
        const res = await item.init.api()
        this.options[i].options = res.map(r => ({
          label: r[item.init.label],
          value: r[item.init.value],
          selected: true,
        }))
      }
    }
  }
}

export class MultiSearch {
  constructor(getOptionsModel = function () {}) {
    this.model = reactive({
      submit: {},
      update: async () => {
        const optionsModel = getOptionsModel()

        // 비어있는 프로퍼티 삭제
        for (const key in optionsModel) {
          if (
            Object.prototype.hasOwnProperty.call(optionsModel, key) &&
            !optionsModel[key]
          ) {
            delete optionsModel[key]
          }
        }

        this.model.submit = optionsModel
      },
    })
  }
}
