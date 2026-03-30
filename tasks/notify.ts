type SuccessNotification = {
    type: 'success',
    message: string,
    duration: number
}

type ErrorNotification = {
    type: 'error',
    message: string,
    retry: boolean,
    errorCode: string
}

type WarningNotification = {
    type: 'warning',
    message: string
}

type Notify = SuccessNotification | ErrorNotification | WarningNotification


const NOTIFICATION_CONFIG = {
    success: { icon: '✔', color: '#4caf50' },
    warning: { icon: '⚠', color: '#ff9800' },
    error: { icon: '✖', color: '#f44336' }
} as const


type NotificationPreview = Pick<Notify, 'type' | 'message'>
type NotificationWithoutMeta = Omit<ErrorNotification, 'errorCode'>
type TrackedNotification = Notify & {
    id: string,
    createdAt: Date,
    readAt?: Date
}

const renderNotification = (n: Notify): string => {
    switch(n.type) {
        case 'success':
            return `${NOTIFICATION_CONFIG.success.icon} ${n.message} (${n.duration}ms)`
        
        case 'warning':
            return `${NOTIFICATION_CONFIG.warning.icon} ${n.message}`

        case 'error':
            return `${NOTIFICATION_CONFIG.error.icon} ${n.message} [${n.errorCode}]`

        default:
            const exhaustiveCheck: never = n
            return exhaustiveCheck
    }
}

const isErrorNotification = (n: Notify): n is ErrorNotification => {
    return n.type === 'error'
}

const getUnread = (notifications: TrackedNotification[]): TrackedNotification[] => {
    return notifications.filter( notification => notification.readAt === undefined )
}

export {
    renderNotification,
    isErrorNotification,
    getUnread,
    NOTIFICATION_CONFIG
}

export type {
    Notify,
    SuccessNotification,
    WarningNotification,
    ErrorNotification,
    NotificationPreview,
    NotificationWithoutMeta,
    TrackedNotification
}