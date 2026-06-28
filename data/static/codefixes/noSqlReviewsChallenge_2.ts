export function updateProductReviews () {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = security.authenticatedUsers.from(req)
    const message = String(req.body.message).trim()
    if (!message || message.length === 0) {
      return res.status(400).json({ error: 'Message cannot be empty' })
    }
    const id = String(req.body.id).trim()
    db.reviewsCollection.update(
      { _id: id },
      { $set: { message: message } }
    ).then(
      (result: { modified: number, original: Array<{ author: any }> }) => {
        res.json(result)
      }, (err: unknown) => {
        res.status(500).json(err)
      })
  }
}