// Copyright 2026, University of Colorado Boulder

/**
 * Defines query parameters that are specific to this simulation.
 * Run with ?log to print query parameters and their values to the browser console at startup.
 *
 * @author Cyrille (Mon Établissement)
 */

import logGlobal from '../../../phet-core/js/logGlobal.js';
import { QueryStringMachine } from '../../../query-string-machine/js/QueryStringMachineModule.js';
import maSim from '../maSim.js';

const MaSimQueryParameters = QueryStringMachine.getAll( {
  //TODO add schemas for query parameters
} );

maSim.register( 'MaSimQueryParameters', MaSimQueryParameters );

// Log query parameters
logGlobal( 'phet.chipper.queryParameters' );
logGlobal( 'phet.preloads.phetio.queryParameters' );
logGlobal( 'phet.maSim.MaSimQueryParameters' );

export default MaSimQueryParameters;