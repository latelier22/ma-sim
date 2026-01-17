import ScreenView from '../../../../joist/js/ScreenView.js';
import Text from '../../../../scenery/js/nodes/Text.js';
import VBox from '../../../../scenery/js/layout/nodes/VBox.js';
import RectangularPushButton from '../../../../sun/js/buttons/RectangularPushButton.js';
import ScientificNotationModel from '../model/ScientificNotationModel.js';
import DerivedProperty from '../../../../axon/js/DerivedProperty.js'; // ajoute en haut du fichier




export default class ScientificNotationScreenView extends ScreenView {

  public constructor( model: ScientificNotationModel ) {
    super();

    const title = new Text( 'Notation scientifique', { font: '24px sans-serif' } );

    const valueLabel = new Text( 'Nombre tiré :', { font: '16px sans-serif' } );
    const valueStringProperty = new DerivedProperty(
  [ model.valueProperty ],
  x => x.toString()
);

const valueText = new Text( valueStringProperty, { font: '20px sans-serif' } );

    const esLabel = new Text( 'Écriture scientifique :', { font: '16px sans-serif' } );
    const esText = new Text( model.scientificStringProperty, { font: '20px sans-serif' } );

    const stepsLabel = new Text( 'Méthode :', { font: '16px sans-serif' } );
    const stepsText = new Text( model.stepsStringProperty, {
      font: '16px monospace',
      maxWidth: 720
    } );

    const button = new RectangularPushButton( {
      content: new Text( 'Tirer un nombre', { font: '18px sans-serif' } ),
      listener: () => model.randomize()
    } );

    const layout = new VBox( {
      children: [ title, button, valueLabel, valueText, esLabel, esText, stepsLabel, stepsText ],
      spacing: 10,
      left: 20,
      top: 20
    } );

    this.addChild( layout );

    // un premier tirage
    model.randomize();
  }
}
