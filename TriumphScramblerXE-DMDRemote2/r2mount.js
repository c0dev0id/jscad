"use strict"
const jscad = require('@jscad/modeling')
const { TAU } = require('@jscad/modeling').maths.constants
const { cylinder } = jscad.primitives
const { rotate } = require('@jscad/modeling').transforms
const { colorize } = require('@jscad/modeling').colors

let handlbarRadius = 0.22 //cm
let handlbarSampleWidth = 5 //cm 

const handlebar = (radius, height) => {
  let Cylinder = cylinder({radius, height})
  let rotatedCylinder = rotate([TAU / 4, 0, 0], Cylinder)
  let coloredRotatedCylinder = colorize([0.7,0.7,0.7,0.2], rotatedCylinder) 
    return coloredRotatedCylinder
}

const main = () => {
  return handlebar(handlbarRadius, handlbarSampleWidth)
}

module.exports = { main }

