import Screen, { ScreenOptions } from '../../../joist/js/Screen.js';
import optionize from '../../../phet-core/js/optionize.js';
import MaSimColors from '../common/MaSimColors.js';
import maSim from '../maSim.js';
import MaSimFluent from '../MaSimFluent.js';

import ScientificNotationModel from './model/ScientificNotationModel.js';
import ScientificNotationScreenView from './view/ScientificNotationScreenView.js';

type SelfOptions = {};
type MaSimScreenOptions = SelfOptions & ScreenOptions;

export default class MaSimScreen extends Screen<ScientificNotationModel, ScientificNotationScreenView> {

  public constructor( providedOptions: MaSimScreenOptions ) {

    const options = optionize<MaSimScreenOptions, SelfOptions, ScreenOptions>()( {
      name: MaSimFluent.screen.nameStringProperty,
      backgroundColorProperty: MaSimColors.screenBackgroundColorProperty
    }, providedOptions );

    super(
      () => new ScientificNotationModel(),
      model => new ScientificNotationScreenView( model ),
      options
    );
  }
}

maSim.register( 'MaSimScreen', MaSimScreen );
