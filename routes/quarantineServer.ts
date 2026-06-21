/*
 * Copyright (c) 2014-2026 Bjoern Kimminich & the OWASP Juice Shop contributors.
 * SPDX-License-Identifier: MIT
 */

import path from 'node:path'
import { type Request, type Response, type NextFunction } from 'express'

export function serveQuarantineFiles () {
  return ({ params, query }: Request, res: Response, next: NextFunction) => {
    const file = params.file

    const sanitizedFile = path.basename(file)
    const quarantineDir = path.resolve('ftp/quarantine/')
    const fullPath = path.resolve(quarantineDir, sanitizedFile)

    if (!fullPath.startsWith(quarantineDir + path.sep) && fullPath !== quarantineDir) {
      res.status(403)
      next(new Error('Access denied'))
    } else {
      res.sendFile(fullPath)
    }
  }
}
