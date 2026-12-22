import {z} from 'zod';
import { getCollection } from '../config/database.js';


export const taskSchemac= z.object({
    title:z.string().min(1).max(150),
    description:z.string().min(1).max(1000).optional(),
    status:z.enum(['pending','in-progress','completed']).default('pending')
})

export const Task = {
    collection(){
        return getCollection('tasks')
    }
}

