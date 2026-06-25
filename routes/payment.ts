/*
 * Copyright (c) 2014-2026 Bjoern Kimminich & the OWASP Juice Shop contributors.
 * SPDX-License-Identifier: MIT
 */

import { type Request, type Response, type NextFunction } from 'express'
import { CardModel } from '../models/card'

interface displayCard {
  UserId: number
  id: number
  fullName: string
  cardNum: string
  expMonth: number
  expYear: number
}

export function getPaymentMethods () {
  return async (req: Request, res: Response, next: NextFunction) => {
    const userId = parseInt(req.body.UserId, 10)
    if (isNaN(userId) || userId <= 0) {
      return res.status(400).json({ status: 'error', data: 'Invalid user ID' })
    }
    const displayableCards: displayCard[] = []
    const cards = await CardModel.findAll({ where: { UserId: userId } })
    cards.forEach(card => {
      const displayableCard: displayCard = {
        UserId: card.UserId,
        id: card.id,
        fullName: card.fullName,
        cardNum: '',
        expMonth: card.expMonth,
        expYear: card.expYear
      }
      const cardNumber = String(card.cardNum)
      displayableCard.cardNum = '*'.repeat(12) + cardNumber.substring(cardNumber.length - 4)
      displayableCards.push(displayableCard)
    })
    res.status(200).json({ status: 'success', data: displayableCards })
  }
}

export function getPaymentMethodById () {
  return async (req: Request, res: Response, next: NextFunction) => {
    const cardId = parseInt(req.params.id, 10)
    const userId = parseInt(req.body.UserId, 10)
    if (isNaN(cardId) || cardId <= 0 || isNaN(userId) || userId <= 0) {
      return res.status(400).json({ status: 'error', data: 'Invalid parameters' })
    }
    const card = await CardModel.findOne({ where: { id: cardId, UserId: userId } })
    const displayableCard: displayCard = {
      UserId: 0,
      id: 0,
      fullName: '',
      cardNum: '',
      expMonth: 0,
      expYear: 0
    }
    if (card != null) {
      displayableCard.UserId = card.UserId
      displayableCard.id = card.id
      displayableCard.fullName = card.fullName
      displayableCard.expMonth = card.expMonth
      displayableCard.expYear = card.expYear

      const cardNumber = String(card.cardNum)
      displayableCard.cardNum = '*'.repeat(12) + cardNumber.substring(cardNumber.length - 4)
    }
    if ((card != null) && displayableCard) {
      res.status(200).json({ status: 'success', data: displayableCard })
    } else {
      res.status(400).json({ status: 'error', data: 'Malicious activity detected' })
    }
  }
}

export function delPaymentMethodById () {
  return async (req: Request, res: Response, next: NextFunction) => {
    const cardId = parseInt(req.params.id, 10)
    const userId = parseInt(req.body.UserId, 10)
    if (isNaN(cardId) || cardId <= 0 || isNaN(userId) || userId <= 0) {
      return res.status(400).json({ status: 'error', data: 'Invalid parameters' })
    }
    const card = await CardModel.destroy({ where: { id: cardId, UserId: userId } })
    if (card) {
      res.status(200).json({ status: 'success', data: 'Card deleted successfully.' })
    } else {
      res.status(400).json({ status: 'error', data: 'Malicious activity detected.' })
    }
  }
}
