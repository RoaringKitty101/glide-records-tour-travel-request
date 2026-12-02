import '@servicenow/sdk/global'
import { ApplicationMenu } from '@servicenow/sdk/core'

export const tourTravelMenu = ApplicationMenu({
    $id: Now.ID['tour-travel-menu'],
    title: 'Tour Travel',
    active: true,
})
