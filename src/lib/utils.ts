import {  clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type {ClassValue} from 'clsx';

export function cn(...inputs: Array<ClassValue>) {
  return twMerge(clsx(inputs))
}

export function truncateMessage(message: string, maxLength: number = 200): string {
  return message.length > maxLength
    ? message.slice(0, maxLength) + "..."
    : message;
}