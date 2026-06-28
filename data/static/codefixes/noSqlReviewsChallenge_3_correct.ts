export function updateProductReviews () {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = security.authenticatedUsers.from(req)

    if (typeof req.body.id !== 'string') {
      res.status(400).send()
      return
    }
    const id = String(req.body.id)

    if (typeof req.body.message !== 'string') {
      res.status(400).send()
      return
    }
    const message = String(req.body.message)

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