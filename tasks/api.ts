type TodoId = number & { readonly __brand: 'TodoId' }
type UserId = number & { readonly __brand: 'UserId' }

const PRIORITIES = [ 'low', 'medium', 'high', 'critical' ] as const
type Priority = typeof PRIORITIES[number]

const PRIORITY_COLORS: Record<Priority, string> = {
    low: 'green',
    medium: 'yellow',
    high: 'orange',
    critical: 'red'
}

interface ToDo {
    id: TodoId,
    title: string,
    completed: boolean,
    priority: Priority,
    createdAt: Date
}

interface User {
    id: UserId,
    name: string,
    email: string
}

type ApiResult<T> = { status: 'success', data: T } | { status: 'error', message: string }

type TodoPreview = Pick<ToDo, 'id' | 'title' | 'completed'>
type TodoCreate = Omit<ToDo, 'id' | 'createdAt'>
type ReadonlyTodo = Readonly<ToDo>

const handleResult = <T>( result: ApiResult<T> ): string => {
    switch(result.status) {
        case 'success':
            return `Success: ${JSON.stringify(result.data)}`

        case 'error':
            return `Error: ${result.message}`

        default:
            const exhaustiveCheck: never = result
            return exhaustiveCheck
    }
}

const apiRequest = <T>( url: string ): ApiResult<T> => {
    return {
        status: 'error',
        message: `Request to ${url} failed`
    }
}

function getTodos(): ApiResult<TodoPreview[]>
function getTodos( id: TodoId ): ApiResult<ToDo>
function getTodos( id?: TodoId ): ApiResult<TodoPreview[] | ToDo> {
    if ( id !== undefined ) {
        return {
            status: 'success',
            data: {
                id,
                title: 'Learn TypeScript',
                completed: false,
                priority: 'high',
                createdAt: new Date()
            }
        }
    }

    return {
        status: 'success',
        data: [
            {
                id: 1 as TodoId,
                title: 'Learn TS',
                completed: false
            }
        ]
    }
}

export {
    getTodos,
    handleResult,
    apiRequest,
    PRIORITIES,
    PRIORITY_COLORS
}

export type {
    TodoId,
    UserId,
    Priority,
    ToDo,
    User,
    ApiResult,
    TodoPreview,
    TodoCreate,
    ReadonlyTodo
}