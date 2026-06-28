export function updateProductReviews () {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = security.authenticatedUsers.from(req)
    const id = String(req.body.id || '').trim()
    if (!id) {
      return res.status(400).json({ error: 'Invalid review ID' })
    }
    const message = String(req.body.message || '').trim()
    if (!message || message.length === 0) {
      return res.status(400).json({ error: 'Message cannot be empty' })
    }
    if (message.length > 5000) {
      return res.status(400).json({ error: 'Message too long' })
    }
    db.reviewsCollection.update(
      { _id: id, author: user.data.email },
      { $set: { message: message } },
      { multi: true }
    ).then(
      (result: { modified: number, original: Array<{ author: any }> }) => {
        res.json(result)
      }, (err: unknown) => {
        res.status(500).json(err)
      })
  }
}