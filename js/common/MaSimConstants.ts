// Copyright 2026, University of Colorado Boulder

/**
 * MaSimConstants is the set of constants used throughout the 'Simula Rasa' simulation.
 *
 * @author Cyrille (Mon Établissement)
 */

import maSim from '../maSim.js';

export default class MaSimConstants {

  private constructor() {
    // Not intended for instantiation.
  }

  public static readonly SCREEN_VIEW_X_MARGIN = 15;
  public static readonly SCREEN_VIEW_Y_MARGIN = 15;
}

maSim.register( 'MaSimConstants', MaSimConstants );