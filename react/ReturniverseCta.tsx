import React from 'react'
import { useCssHandles } from 'vtex.css-handles'
import { useOrderGroup } from 'vtex.order-placed/OrderGroupContext'

interface Props {
  title: string
}

const CSS_HANDLES = ['title'] as const

const ReturniverseCta = ({ title }: Props) => {
  const { handles } = useCssHandles(CSS_HANDLES)

  const orderGroup = useOrderGroup()

  console.log('Order data in ReturniverseCta component:', orderGroup)

  return (
    <div>
      <a href={`https://www.returniverse.com/${orderGroup?.orders[0].orderId}`} target='_blank' className={handles.title}>{title}</a>
    </div>
  )
}

export default ReturniverseCta
