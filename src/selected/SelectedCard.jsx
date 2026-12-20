import React,{
  useEffect,
  useRef,
  useState
} from 'react';

import {
  verifySelectedLearner,
  updateSelected2027ListingConsent,
  getSelected2027ListingConsent,
  selectedCardConfigured
} from './selectedCardApi';

import {
  renderSelectedCard,
  downloadCanvas,
  shareCanvas
} from './selectedCardRenderer';

import './selectedCard.css';

export default function SelectedCard(){
  const [email,setEmail]=useState('');
  const [code,setCode]=useState('');
  const [verified,setVerified]=useState(null);

  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  const [notice,setNotice]=useState('');
  const [listingBusy,setListingBusy]=useState(false);
  const [listingConsent,setListingConsent]=useState(false);
  const [listingNotice,setListingNotice]=useState('');

  const [photo,setPhoto]=useState(null);
  const [zoom,setZoom]=useState(1);
  const [offsetX,setOffsetX]=useState(0);
  const [offsetY,setOffsetY]=useState(0);

  const canvasRef=useRef(null);
  const [renderReady,setRenderReady]=useState(false);

  useEffect(()=>{
    document.title='I Have Been Selected | WOMATE';
  },[]);

  useEffect(()=>{
    if(!verified || !canvasRef.current) return;

    let active=true;setRenderReady(false);
    renderSelectedCard(canvasRef.current,{...verified,photo,zoom,offsetX,offsetY})
      .then(()=>{if(active)setRenderReady(true)})
      .catch(()=>{if(active)setError('Could not load the selection artwork. Please retry.')});
    return()=>{active=false};
  },[
    verified,
    photo,
    zoom,
    offsetX,
    offsetY
  ]);

  async function verify(e){
    e.preventDefault();

    setBusy(true);
    setError('');
    setNotice('');

    try{
      const result=
        await verifySelectedLearner(
          email,
          code
        );

      setVerified(result);
      setListingConsent(false);
      setListingNotice('');
      if(['she-leads-climate-c3-2027','she-leads-asia-c1-2027'].includes(result.programmeSlug)){
        getSelected2027ListingConsent(email,code).then(value=>setListingConsent(value===true)).catch(()=>{});
      }
      window.dispatchEvent(new CustomEvent('womate:selected-verified',{detail:{verified:true,programmeSlug:result.programmeSlug,cohortLabel:result.cohortLabel}}));
    }catch(err){
      setError(
        err?.message||
        'Unable to verify selection.'
      );
    }finally{
      setBusy(false);
    }
  }

  function choosePhoto(e){
    const file=e.target.files?.[0];

    if(!file) return;

    setError('');
    setNotice('');

    if(
      !/^image\/(png|jpe?g|webp)$/i.test(
        file.type
      )
    ){
      setError(
        'Upload a JPG, PNG or WebP photograph.'
      );
      return;
    }

    if(file.size>12*1024*1024){
      setError(
        'Please use an image smaller than 12 MB.'
      );
      return;
    }

    const url=URL.createObjectURL(file);
    const img=new Image();

    img.onload=()=>{
      setPhoto(img);
      setZoom(1);
      setOffsetX(0);
      setOffsetY(0);

      URL.revokeObjectURL(url);
    };

    img.onerror=()=>{
      setError(
        'That photograph could not be opened.'
      );

      URL.revokeObjectURL(url);
    };

    img.src=url;
  }

  const safeName=
    verified?.fullName||
    'Learner';

  const filename=
    `WOMATE_Selected_${verified?.programmeSlug?.includes('2027')?(verified.programmeSlug.includes('asia')?'Asia_2027_':'Africa_2027_'):''}${safeName
      .replace(/[^a-z0-9]+/gi,'_')
      .replace(/^_|_$/g,'')}.png`;

  function download(){
    if(!photo || !renderReady || !canvasRef.current) return;

    downloadCanvas(
      canvasRef.current,
      filename
    );
  }

  async function share(){
    if(!photo || !renderReady || !canvasRef.current) return;

    setNotice('');

    try{
      const shared=
        await shareCanvas(
          canvasRef.current,
          filename
        );

      if(!shared){
        download();

        setNotice(
          'Your PNG has been downloaded. Share it from your device.'
        );
      }
    }catch(err){
      if(err?.name!=='AbortError'){
        setNotice(
          'Direct sharing is unavailable here. Download the PNG and share it from your device.'
        );
      }
    }
  }

  function reset(){
    window.dispatchEvent(new CustomEvent('womate:selected-verified',{detail:{verified:false}}));
    setVerified(null);
    setListingConsent(false);
    setListingNotice('');
    setPhoto(null);
    setCode('');
    setError('');
    setNotice('');
    setZoom(1);
    setOffsetX(0);
    setOffsetY(0);
  }

  return (
    <div className={'selectedPage'+(verified?.programmeSlug==='she-leads-climate-c3-2027'?' selectedAfrica2027':verified?.programmeSlug==='she-leads-asia-c1-2027'?' selectedAsia2027':'')}>

      <header className="selectedTop">
        <a
          className="selectedBrand"
          href="/"
          aria-label="WOMATE home"
        >
          <img
            src="/assets/img/logo.svg"
            alt="WOMATE"
          />
        </a>
      </header>

      <main className="selectedMain">

        <section className="selectedIntro">
          <h1>
            {verified?'Your selection graphic':"You've been selected."}
          </h1>
        </section>

        {!verified ? (

          <section className="selectedVerify">


            <form onSubmit={verify}>

              <label>
                Email address

                <input
                  required
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={e=>
                    setEmail(e.target.value)
                  }
                />
              </label>

              <label>
                Selection code

                <input
                  required
                  type="text"
                  autoComplete="one-time-code"
                  autoCapitalize="characters"
                  placeholder="Your WOMATE code"
                  maxLength={20}
                  value={code}
                  onChange={e=>
                    setCode(
                      e.target.value
                        .toUpperCase()
                    )
                  }
                />
              </label>

              {!selectedCardConfigured && (
                <p className="selectedError">
                  Selection verification is
                  not configured on this
                  deployment yet.
                </p>
              )}

              {error && (
                <p
                  className="selectedError"
                  role="alert"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={
                  busy||
                  !selectedCardConfigured
                }
              >
                {
                  busy
                    ? 'Verifying…'
                    : 'Verify selection'
                }
              </button>

            </form>

          </section>

        ) : (

          <section className="selectedStudio">

            <aside className="selectedControls">

              <h2>
                {verified.fullName}
              </h2>

              <p>
                {verified.programmeName}
                <br/>
                <b>
                  {verified.cohortLabel}
                </b>
              </p>

              {['she-leads-climate-c3-2027','she-leads-asia-c1-2027'].includes(verified.programmeSlug)&&(
                <div className="selected2027Listing">
                  
                  <h3>Public directory</h3>
                  <p>Your name, country and cohort may appear after offer acceptance and publication. Email, phone and code stay private.</p>
                  <label className="selected2027ListingChoice">
                    <input
                      type="checkbox"
                      checked={listingConsent}
                      disabled={listingBusy}
                      onChange={async e=>{
                        const desired=e.target.checked;
                        setListingBusy(true);
                        setListingNotice('');
                        try{
                          await updateSelected2027ListingConsent(email,code,desired);
                          setListingConsent(desired);
                          setListingNotice(desired?'Your permission has been saved. Your name will only appear after your offer is accepted and WOMATE publishes this cohort.':'Your directory permission has been withdrawn.');
                          window.dispatchEvent(new CustomEvent('womate:selected-directory-refresh'));
                        }catch(err){
                          setListingNotice(err?.message||'Could not save your directory preference.');
                        }finally{setListingBusy(false)}
                      }}
                    />
                    <span>{listingBusy?'Saving your preference…':'Include me in the public directory.'}</span>
                  </label>
                  {listingNotice&&<p role="status" className="selected2027ListingNotice">{listingNotice}</p>}
                  <p className="selected2027ListingFoot">Optional. Uncheck to withdraw consent.</p>
                </div>
              )}

              <label className="selectedUpload">
                <span>
                  Upload photograph
                </span>

                <input
                  type="file"
                  accept="
                    image/png,
                    image/jpeg,
                    image/webp
                  "
                  onChange={choosePhoto}
                />
              </label>

              <p className="selectedPhotoPrivacy">Your photo stays on your device.</p>

              {photo && (
                <div className="selectedAdjust">

                  <label>
                    Zoom
                    <input
                      type="range"
                      min="1"
                      max="2.2"
                      step="0.02"
                      value={zoom}
                      onChange={e=>
                        setZoom(
                          Number(e.target.value)
                        )
                      }
                    />
                  </label>

                  <label>
                    Move left / right
                    <input
                      type="range"
                      min="-100"
                      max="100"
                      value={offsetX}
                      onChange={e=>
                        setOffsetX(
                          Number(e.target.value)
                        )
                      }
                    />
                  </label>

                  <label>
                    Move up / down
                    <input
                      type="range"
                      min="-100"
                      max="100"
                      value={offsetY}
                      onChange={e=>
                        setOffsetY(
                          Number(e.target.value)
                        )
                      }
                    />
                  </label>

                </div>
              )}

              {error && (
                <p className="selectedError">
                  {error}
                </p>
              )}

              <button
                type="button"
                className="selectedReset"
                onClick={reset}
              >
                Verify a different selection
              </button>

            </aside>

            <div className="selectedPreview">

              <div className="selectedCanvasWrap">
                <canvas
                  ref={canvasRef}
                  aria-label="WOMATE selected card preview"
                />
              </div>

              <div className="selectedActions">

                <button
                  type="button"
                  disabled={!photo||!renderReady}
                  onClick={download}
                >
                  Download PNG
                </button>

                <button
                  type="button"
                  className="selectedShare"
                  disabled={!photo||!renderReady}
                  onClick={share}
                >
                  Share card
                </button>

              </div>

              {!photo && (
                <p className="selectedHint">
                  Upload your photograph to
                  enable download and sharing.
                </p>
              )}

              {notice && (
                <p className="selectedHint">
                  {notice}
                </p>
              )}

            </div>

          </section>

        )}

      </main>



    </div>
  );
}
