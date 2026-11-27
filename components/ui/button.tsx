import {Slot} from 'radix-ui';
import {cva, type VariantProps} from 'class-variance-authority';
import {twMerge} from 'tailwind-merge';
import {clsx} from 'clsx';
import type {ComponentProps} from 'react';

// Local shadcn/ui-style Button primitive: Radix Slot, CVA variants, and native button semantics.
const variants = cva('button',{variants:{variant:{default:'button-primary',outline:'button-outline'}},defaultVariants:{variant:'default'}});
export function Button({className,variant,asChild=false,...props}:ComponentProps<'button'> & VariantProps<typeof variants> & {asChild?:boolean}){
 const C = asChild ? Slot.Root : 'button';
 return <C className={twMerge(clsx(variants({variant}),className))} {...props}/>;
}
