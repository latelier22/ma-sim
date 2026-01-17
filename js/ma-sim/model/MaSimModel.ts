// Copyright 2026, University of Colorado Boulder

/**
 * TODO Describe this class and its responsibilities.
 *
 * @author Cyrille (Mon Établissement)
 */

import TModel from '../../../../joist/js/TModel.js';
import PickRequired from '../../../../phet-core/js/types/PickRequired.js';
import { PhetioObjectOptions } from '../../../../tandem/js/PhetioObject.js';
import maSim from '../../maSim.js';

type SelfOptions = {
  //TODO add options that are specific to MaSimModel here
};

type MaSimModelOptions = SelfOptions & PickRequired<PhetioObjectOptions, 'tandem'>;

export default class MaSimModel implements TModel {

  public constructor( providedOptions: MaSimModelOptions ) {
    //TODO
  }

  /**
   * Resets the model.
   */
  public reset(): void {
    //TODO
  }

  /**
   * Steps the model.
   * @param dt - time step, in seconds
   */
  public step( dt: number ): void {
    //TODO
  }
}

maSim.register( 'MaSimModel', MaSimModel );