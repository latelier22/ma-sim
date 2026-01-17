// Copyright 2026, University of Colorado Boulder

/**
 * TODO Describe this class and its responsibilities.
 *
 * @author Cyrille (Mon Établissement)
 */

import ScreenView, { ScreenViewOptions } from '../../../../joist/js/ScreenView.js';
import optionize from '../../../../phet-core/js/optionize.js';
import ResetAllButton from '../../../../scenery-phet/js/buttons/ResetAllButton.js';
import MaSimConstants from '../../common/MaSimConstants.js';
import maSim from '../../maSim.js';
import MaSimModel from '../model/MaSimModel.js';

type SelfOptions = {
 //TODO add options that are specific to MaSimScreenView here
};

type MaSimScreenViewOptions = SelfOptions & ScreenViewOptions;

export default class MaSimScreenView extends ScreenView {

  public constructor( model: MaSimModel, providedOptions: MaSimScreenViewOptions ) {

    const options = optionize<MaSimScreenViewOptions, SelfOptions, ScreenViewOptions>()( {

      //TODO add default values for optional SelfOptions here

      //TODO add default values for optional ScreenViewOptions here
    }, providedOptions );

    super( options );

    const resetAllButton = new ResetAllButton( {
      listener: () => {
        model.reset();
        this.reset();
      },
      right: this.layoutBounds.maxX - MaSimConstants.SCREEN_VIEW_X_MARGIN,
      bottom: this.layoutBounds.maxY - MaSimConstants.SCREEN_VIEW_Y_MARGIN,
      tandem: options.tandem.createTandem( 'resetAllButton' )
    } );
    this.addChild( resetAllButton );
  }

  /**
   * Resets the view.
   */
  public reset(): void {
    //TODO
  }

  /**
   * Steps the view.
   * @param dt - time step, in seconds
   */
  public override step( dt: number ): void {
    //TODO
  }
}

maSim.register( 'MaSimScreenView', MaSimScreenView );