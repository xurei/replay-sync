import React from 'react'; //eslint-disable-line no-unused-vars
import Styled from 'styled-components';
import { MultiTimelines } from './components/multi-timelines';

import { style } from './App.css.js';

let metaByStreamer = null;

class StatsView extends React.Component {
  static propTypes = {};
  
  constructor(props) {
    super(props);
    metaByStreamer = props.metaByStreamer;
  }
  
  render() {
    const props = this.props;
    console.log(props);
  
  // &.persisted {
  //     background: ${props => props.config.colorPalette.timeline.persistedVideo};
  //   }
  //
  // &.disabled {
  //     background: ${props => props.config.colorPalette.timeline.disabledVideo} !important;
  //   }
    
    return (
      <div className={props.className}>
        <style>{style}</style>
        <ul style={{display: 'inline-block', padding: 0, margin: 0}}>
          <li style={{background: props.config.colorPalette.timeline.originalVideo}}>Original</li>
          <li style={{background: props.config.colorPalette.timeline.persistedVideo}}>Persisted</li>
          <li style={{background: props.config.colorPalette.timeline.confirmedVideo}}>Confirmed</li>
        </ul>
        <MultiTimelines
          config={props.config}
          streamersObj={props.streamersObj}
          metaByStreamer={props.metaByStreamer}
          time={0}
          streamers={Object.keys(metaByStreamer).map(streamer => ({ name: streamer, visible: true }))}
          statsMode
        />
      </div>
    );
  }
}

//language=SCSS
StatsView = Styled(StatsView)`
& {
  padding: 20px;
  overflow: scroll;
  height: 100vh;
  
  table {
    width: 100%;
    position: relative;
  }

  thead td {
    //background: #47AF2E;
    background: #1d6d0c;
    color: #fff;
    text-align: center;
    width: 6.6666%;
    padding: 6px 0 4px 0;
  }
  
  .stats-mode .timeline__vod-block {
    &.persisted.confirmed {
      background: ${props => props.config.colorPalette.timeline.confirmedVideo};
    }
    
    &.persisted.error {
      background: ${props => props.config.colorPalette.timeline.erroneousVideo};
    }
    
    &.original {
      background: ${props => props.config.colorPalette.timeline.originalVideo};
    }
    
    &.persisted {
      background: ${props => props.config.colorPalette.timeline.persistedVideo};
    }
  }
}
`;

export { StatsView };
