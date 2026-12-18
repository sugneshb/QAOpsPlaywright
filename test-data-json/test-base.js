import{test as base} from '@playwright/test'

exports.Customtest =  base.extend({

    testDataForOrder:
    {
        username: "suganeshbhoir@gmail.com",
        password: "Sug@9224bhoir"
    }
}
)